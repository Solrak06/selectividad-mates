"""python -I -X utf8 herramientas/generar-arte.py <carpeta para guardar lo descargado>
Baja de Wikimedia Commons las obras de la lista (dominio público o licencia Creative Commons), las reduce a WebP en data/arte/ y escribe data/arte.js con su ficha y su crédito.
Lo ya descargado no se vuelve a pedir. Va despacio a propósito: Wikimedia corta a quien pide muy deprisa.
Solo obras cuyo autor murió hace más de 80 años (plazo que se aplica en España a quien falleció antes de diciembre de 1987), edificios en la vía pública o imágenes liberadas. Picasso, Duchamp, Kahlo, Dalí, Matisse, Le Corbusier y Bourgeois no entran: sus escenas son esquemas propios."""
import io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
UA = {'User-Agent': 'selectividad-edu-build/1.0 (static educational site; python-urllib)'}
# id: archivo en Commons | título (con * delante si no va en cursiva) | autoría | fecha | dónde está | lado mayor en píxeles (1100 si no se dice)
OBRAS = '''
altamira: 9 Bisonte Magdaleniense polícromo.jpg | *Bisonte del techo de Altamira | Paleolítico superior | hace unos 15 000 años | Cueva de Altamira, Cantabria
willendorf: Venus of Willendorf frontview retouched 2.jpg | *Venus de Willendorf | Paleolítico superior | hace unos 30 000 años | Museo de Historia Natural, Viena | 900
stonehenge: Stonehenge2007 07 30.jpg | *Stonehenge | Neolítico y Edad del Bronce | III milenio a. C. | Salisbury, Inglaterra
ur: Ziggarat of Ur 001.jpg | *Zigurat de Ur (restaurado) | arte sumerio | siglo XXI a. C. | Nasiriya, Irak
hammurabi: P1050763 Louvre code Hammurabi face rwk.JPG | *Estela del Código de Hammurabi | arte babilónico | hacia 1750 a. C. | Louvre, París
guiza: Pyramids of the Giza Necropolis.jpg | *Pirámides de Guiza | Imperio Antiguo de Egipto | siglo XXVI a. C. | Guiza, Egipto
djoser: Sakkara 01.jpg | *Pirámide escalonada de Zoser | Imhotep | siglo XXVII a. C. | Saqqara, Egipto
karnak: Temple de Louxor 68.jpg | *Sala hipóstila de Karnak | Imperio Nuevo de Egipto | siglo XIII a. C. | Luxor, Egipto
narmer: Narmer Palette.jpg | *Paleta de Narmer | Egipto, inicio de las dinastías | hacia 3100 a. C. | Museo Egipcio, El Cairo
nebamun: TombofNebamun-2.jpg | *Caza en los pantanos, tumba de Nebamun | Imperio Nuevo de Egipto | hacia 1350 a. C. | Museo Británico, Londres
nefertiti: Nofretete Neues Museum.jpg | *Busto de Nefertiti | Tutmose | hacia 1340 a. C. | Neues Museum, Berlín
partenon: West Facade of the Parthenon on September 20, 2020.jpg | *Partenón | Ictino y Calícrates | 447-432 a. C. | Acrópolis de Atenas
kuros: Marble statue of a kouros (youth) MET DT263.jpg | *Kuros de Nueva York | arte griego arcaico | hacia 590 a. C. | Museo Metropolitano, Nueva York
doriforo: Doryphoros MAN Napoli Inv6011-2.jpg | Doríforo | Policleto (copia romana) | hacia 440 a. C. | Museo Arqueológico, Nápoles
discobolo: Discobulus.jpg | Discóbolo | Mirón (copia romana) | hacia 450 a. C. |
laocoonte: Laocoon Pio-Clementino Inv1059-1064-1067.jpg | Laocoonte y sus hijos | Agesandro, Polidoro y Atenodoro | siglo I a. C. (discutida) | Museos Vaticanos
samotracia: Victoire de Samothrace - Musee du Louvre - 20190812.jpg | *Victoria de Samotracia | arte helenístico | hacia 190 a. C. | Louvre, París
panteon: Pantheon (Rome) - Right side and front.jpg | *Panteón de Roma | época de Adriano | hacia 118-125 | Roma
panini: Pantheon-panini.jpg | Interior del Panteón | Giovanni Paolo Panini | hacia 1734 | National Gallery of Art, Washington
coliseo: Colosseo 2020.jpg | *Coliseo | dinastía Flavia | 72-80 | Roma
segovia: Aqueduct of Segovia 08.jpg | *Acueducto de Segovia | ingeniería romana | siglos I-II | Segovia
augusto: Statue-Augustus.jpg | *Augusto de Prima Porta | arte romano | siglo I | Museos Vaticanos
constantino: Arch of Constantine (Rome) - South side, from Via triumphalis.jpg | *Arco de Constantino | arte romano | 315 | Roma
sofia: Hagia Sophia (228968325).jpeg | *Santa Sofía | Antemio de Tralles e Isidoro de Mileto | 532-537 | Estambul
cordoba: Mezquita cordoba arcos flotantes.jpg | *Mezquita de Córdoba | arte califal y emiral | siglos VIII-X | Córdoba
leones: Fountain in Patio de los Leones, Alhambra, 16.08.14.jpg | *Patio de los Leones, Alhambra | arte nazarí | siglo XIV | Granada
nave: San Pedro de la Nave-Almendra San Pedro de la Nave 175.jpg | *San Pedro de la Nave | arte visigodo | siglo VII | El Campillo, Zamora
fromista: San Martín de Tours 2020 - west.jpg | *San Martín de Frómista | románico | siglo XI | Frómista, Palencia
tahull: Meister aus Tahull 001.jpg | *Pantocrátor de San Clemente de Tahull | Maestro de Tahull | hacia 1123 | MNAC, Barcelona
notredame: Notre-Dame de Paris, 4 October 2017.jpg | *Notre-Dame de París | gótico | siglos XII-XIV | París
leon: León. Interior de la catedral de León.JPG | *Interior de la catedral de León | gótico | siglo XIII | León
capilla: Sainte Chapelle - Upper level 1.jpg | *Sainte-Chapelle | gótico | 1241-1248 | París
giotto: Compianto sul Cristo morto.jpg | Llanto sobre Cristo muerto | Giotto | hacia 1305 | Capilla Scrovegni, Padua
arnolfini: Van Eyck - Arnolfini Portrait.jpg | El matrimonio Arnolfini | Jan van Eyck | 1434 | National Gallery, Londres | 1800
trinidad: Masaccio, trinità.jpg | La Trinidad | Masaccio | hacia 1427 | Santa Maria Novella, Florencia
florencia: Cattedrale di Santa Maria del Fiore – Il Duomo di Firenze.jpg | *Cúpula de la catedral de Florencia | Filippo Brunelleschi | 1420-1436 | Florencia
venus: Sandro Botticelli - La nascita di Venere - Google Art Project - edited.jpg | El nacimiento de Venus | Sandro Botticelli | hacia 1485 | Uffizi, Florencia
gioconda: Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg | La Gioconda | Leonardo da Vinci | hacia 1503-1519 | Louvre, París
cena: Leonardo da Vinci - The Last Supper high res.jpg | La última cena | Leonardo da Vinci | 1495-1498 | Santa Maria delle Grazie, Milán | 1500
atenas: "The School of Athens" by Raffaello Sanzio da Urbino.jpg | La escuela de Atenas | Rafael | 1509-1511 | Palacio Apostólico, Vaticano | 1700
adan: Michelangelo - Creation of Adam (cropped).jpg | La creación de Adán | Miguel Ángel | hacia 1511 | Capilla Sixtina, Vaticano
david-ma: Michelangelo's David - right view 2.jpg | David | Miguel Ángel | 1501-1504 | Galería de la Academia, Florencia
orgaz: El Greco - The Burial of the Count of Orgaz.JPG | El entierro del señor de Orgaz | El Greco | 1586-1588 | Iglesia de Santo Tomé, Toledo | 1400
escorial: Monasterio de El Escorial en Madrid.jpg | *Monasterio de El Escorial | Juan Bautista de Toledo y Juan de Herrera | 1563-1584 | San Lorenzo de El Escorial
sofonisba: Self-portrait at the Easel Painting a Devotional Panel by Sofonisba Anguissola.jpg | Autorretrato ante el caballete | Sofonisba Anguissola | hacia 1556 | Castillo de Łańcut, Polonia
delicias: El jardín de las Delicias, de El Bosco.jpg | El jardín de las delicias | El Bosco | 1490-1500 | Museo del Prado, Madrid | 1800
sanpedro: St Peter's Square, Vatican City - April 2007.jpg | *Plaza de San Pedro | Gian Lorenzo Bernini | 1656-1667 | Vaticano
sancarlo: San Carlo alle Quattro Fontane - Front.jpg | *San Carlos de las Cuatro Fuentes | Francesco Borromini | siglo XVII | Roma
david-b: Bernini's David 01.jpg | David | Gian Lorenzo Bernini | 1623-1624 | Galería Borghese, Roma
dafne: Apollo and Daphne (Bernini).jpg | Apolo y Dafne | Gian Lorenzo Bernini | 1622-1625 | Galería Borghese, Roma
teresa: Ecstasy of Saint Teresa September 2015-2a.jpg | Éxtasis de santa Teresa | Gian Lorenzo Bernini | 1647-1652 | Santa Maria della Vittoria, Roma
mateo: The Calling of Saint Matthew-Caravaggo (1599-1600).jpg | La vocación de san Mateo | Caravaggio | 1599-1600 | San Luis de los Franceses, Roma
judit-c: Judith Beheading Holofernes - Caravaggio.jpg | Judit y Holofernes | Caravaggio | hacia 1599 | Palacio Barberini, Roma
judit-a: Artemisia Gentileschi - Judith Beheading Holofernes - WGA8563.jpg | Judit decapitando a Holofernes | Artemisia Gentileschi | hacia 1612-1613 | Museo de Capodimonte, Nápoles
meninas: Las Meninas, by Diego Velázquez, from Prado in Google Earth.jpg | Las meninas | Diego Velázquez | 1656 | Museo del Prado, Madrid | 1800
breda: Velazquez-The Surrender of Breda.jpg | La rendición de Breda | Diego Velázquez | hacia 1635 | Museo del Prado, Madrid
hilanderas: Velazquez-las hilanderas.jpg | Las hilanderas | Diego Velázquez | hacia 1655-1660 | Museo del Prado, Madrid
huevos: Diego Velazquez - An Old Woman Cooking Eggs - Google Art Project.jpg | Vieja friendo huevos | Diego Velázquez | 1618 | Galería Nacional de Escocia, Edimburgo
noche-r: The Nightwatch by Rembrandt - Rijksmuseum.jpg | La ronda de noche | Rembrandt | 1642 | Rijksmuseum, Ámsterdam
lechera: Johannes Vermeer - Het melkmeisje - Google Art Project.jpg | La lechera | Johannes Vermeer | hacia 1660 | Rijksmuseum, Ámsterdam
roldan: Virgen de la leche, Luisa Roldán.jpg | Virgen de la leche | Luisa Roldán | 1689-1706 | Museo de Bellas Artes, Sevilla
horacios: Jacques-Louis David, Le Serment des Horaces.jpg | El juramento de los Horacios | Jacques-Louis David | 1784 | Louvre, París
psique: 0 Psyché ranimée par le baiser de l'Amour - Canova - Louvre 1.JPG | Psique reanimada por el beso del Amor | Antonio Canova | 1787-1793 | Louvre, París
medusa: JEAN LOUIS THÉODORE GÉRICAULT - La Balsa de la Medusa (Museo del Louvre, 1818-19).jpg | La balsa de la Medusa | Théodore Géricault | 1818-1819 | Louvre, París
libertad: Eugène Delacroix - Le 28 Juillet. La Liberté guidant le peuple.jpg | La Libertad guiando al pueblo | Eugène Delacroix | 1830 | Louvre, París
caminante: Caspar David Friedrich - Wanderer above the Sea of Fog.jpeg | El caminante sobre el mar de nubes | Caspar David Friedrich | hacia 1817 | Kunsthalle, Hamburgo
quitasol: El Quitasol (Goya).jpg | El quitasol | Francisco de Goya | 1777 | Museo del Prado, Madrid
carlosiv: La familia de Carlos IV.jpg | La familia de Carlos IV | Francisco de Goya | 1800 | Museo del Prado, Madrid
razon: Francisco José de Goya y Lucientes - The sleep of reason produces monsters (No. 43), from Los Caprichos - Google Art Project.jpg | El sueño de la razón produce monstruos | Francisco de Goya | 1799 | grabado de «Los caprichos»
tresmayo: El Tres de Mayo, by Francisco de Goya, from Prado thin black margin.jpg | El 3 de mayo en Madrid | Francisco de Goya | 1814 | Museo del Prado, Madrid
saturno: Francisco de Goya, Saturno devorando a su hijo (1819-1823).jpg | Saturno | Francisco de Goya | 1820-1823 | Museo del Prado, Madrid
picapedreros: Gustave Courbet - The Stonebreakers - WGA05457.jpg | Los picapedreros | Gustave Courbet | 1849 | destruido en 1945
espigadoras: Jean-François Millet - Gleaners - Google Art Project 2.jpg | Las espigadoras | Jean-François Millet | 1857 | Museo de Orsay, París
olympia: Edouard Manet - Olympia - Google Art ProjectFXD.jpg | Olympia | Édouard Manet | 1863 | Museo de Orsay, París
impresion: Monet - Impression, Sunrise.jpg | Impresión, sol naciente | Claude Monet | 1872 | Museo Marmottan Monet, París
jatte: A Sunday on La Grande Jatte, Georges Seurat, 1884.jpg | Tarde de domingo en la isla de la Grande Jatte | Georges Seurat | 1884-1886 | Art Institute, Chicago | 2000
noche: Van Gogh - Starry Night - Google Art Project.jpg | La noche estrellada | Vincent van Gogh | 1889 | MoMA, Nueva York | 1500
victoire: Paul Cézanne - Mont Sainte-Victoire - Google Art Project.jpg | La montaña Sainte-Victoire | Paul Cézanne | hacia 1902-1906 |
gauguin: Paul Gauguin - D'ou venons-nous.jpg | ¿De dónde venimos? ¿Quiénes somos? ¿Adónde vamos? | Paul Gauguin | 1897-1898 | Museo de Bellas Artes, Boston
grito: Edvard Munch, 1893, The Scream, oil, tempera and pastel on cardboard, 91 x 73 cm, National Gallery of Norway.jpg | El grito | Edvard Munch | 1893 | Museo Nacional, Oslo
pensador: Le Penseur by Rodin (Kunsthalle Bielefeld) 2014-04-10.JPG | El pensador | Auguste Rodin | 1880-1904 | copia en bronce de Bielefeld, Alemania
beso: Rodin - Le Baiser 06.jpg | El beso | Auguste Rodin | hacia 1882 |
eiffel: Tour Eiffel Wikimedia Commons (cropped).jpg | *Torre Eiffel | Gustave Eiffel y su equipo | 1887-1889 | París
mila: Casa Milà, general view.jpg | *Casa Milà, La Pedrera | Antoni Gaudí | 1906-1912 | Barcelona
sagrada: Fachada de la Sagrada Familia - 2026 - a.jpg | *Sagrada Familia | Antoni Gaudí y continuadores | desde 1882 | Barcelona
kandinsky: Vassily Kandinsky, 1913 - Composition 7.jpg | Composición VII | Vasili Kandinski | 1913 | Galería Tretiakov, Moscú
mondrian: Piet Mondriaan, 1930 - Mondrian Composition II in Red, Blue, and Yellow.jpg | Composición II en rojo, azul y amarillo | Piet Mondrian | 1930 | Kunsthaus, Zúrich | 900
cascada: Fallingwater front.jpg | *Casa de la Cascada | Frank Lloyd Wright | 1936-1939 | Pensilvania, Estados Unidos
bauhaus: 6265 Dessau.JPG | *Edificio de la Bauhaus | Walter Gropius | 1925-1926 | Dessau, Alemania
gugg: Museo Guggenheim, Bilbao (31273245344).jpg | *Museo Guggenheim | Frank Gehry | 1997 | Bilbao
pittura: Self-portrait as the Allegory of Painting (La Pittura) - Artemisia Gentileschi.jpg | Autorretrato como alegoría de la Pintura | Artemisia Gentileschi | hacia 1638 | Royal Collection, Reino Unido
antonieta: Louise Elisabeth Vigée-Lebrun - Marie-Antoinette de Lorraine-Habsbourg, reine de France et ses enfants - Google Art Project.jpg | María Antonieta y sus hijos | Élisabeth Vigée Le Brun | 1787 | Palacio de Versalles
cuna: Berthe Morisot - The Cradle - Google Art Project.jpg | La cuna | Berthe Morisot | 1872 | Museo de Orsay, París
bano: Mary Cassatt - The Child's Bath - Google Art Project.jpg | El baño del niño | Mary Cassatt | 1893 | Art Institute, Chicago
madura: Camille Claudel.- L’Âge mûr ou La Destinée, 1899, bronze (3).jpg | La edad madura | Camille Claudel | 1899 |
niepce: Untitled (point de vue), Niépce 1827 — HRC 2020 (cropped).jpg | Vista desde la ventana en Le Gras | Nicéphore Niépce | hacia 1826-1827 | Harry Ransom Center, Austin
daguerre: Boulevard du Temple by Daguerre.jpg | Bulevar del Temple | Louis Daguerre | 1838 | París
caballo: The Horse in motion. "Abe Edgington," owned by Leland Stanford; driven by C. Marvin, trotting at a 2-24 gait over the Palo Alto track, 15th June 1878 LOC 13624627695.jpg | El caballo en movimiento | Eadweard Muybridge | 1878 | Biblioteca del Congreso, Washington
lange: Lange-MigrantMother02.jpg | Madre migrante | Dorothea Lange | 1936 | Biblioteca del Congreso, Washington
melies: Le voyage dans la lune drawing.jpg | *Dibujo para «Viaje a la Luna» | Georges Méliès | 1902 |
cristal: Crystal Palace General view from Water Temple.jpg | *Crystal Palace | Joseph Paxton | 1851 (trasladado en 1854) | Londres
reliance: Reliance Building in September 2015.jpg | *Reliance Building | Burnham y compañía | 1890-1895 | Chicago
hokusai: Tsunami by hokusai 19th century.jpg | La gran ola de Kanagawa | Katsushika Hokusai | hacia 1831 | estampa japonesa
hiroshige: Hiroshige, Sudden shower over Shin-Ōhashi bridge and Atake, 1857.jpg | Lluvia repentina sobre el puente Shin-Ohashi | Utagawa Hiroshige | 1857 | estampa japonesa
puente: Vincent van Gogh - Brug in de regen- naar Hiroshige - Google Art Project.jpg | Puente bajo la lluvia (según Hiroshige) | Vincent van Gogh | 1887 | Museo Van Gogh, Ámsterdam
goulue: Lautrec moulin rouge, la goulue (poster) 1891.jpg | Moulin Rouge: La Goulue | Henri de Toulouse-Lautrec | 1891 | cartel en litografía
marc: Marc, Franz - Blue Horse I - Google Art Project.jpg | Caballo azul I | Franz Marc | 1911 | Lenbachhaus, Múnich
kirchner: Kirchner Berlin Street Scene 1913.jpg | Escena de calle en Berlín | Ernst Ludwig Kirchner | 1913 | Neue Galerie, Nueva York
klint: Hilma af Klint - The Ten Largest No. 7 - Adulthood - 1907.jpg | Los diez mayores, n.º 7. Edad adulta | Hilma af Klint | 1907 |
malevich: Kazimir Malevich, 1915, Black Suprematic Square, oil on linen canvas, 79.5 x 79.5 cm, Tretyakov Gallery, Moscow.jpg | Cuadrado negro | Kazimir Malévich | 1915 | Galería Tretiakov, Moscú | 800
cesta: Paul Cézanne - The Basket of Apples - 1926.252 - Art Institute of Chicago.jpg | La cesta de manzanas | Paul Cézanne | hacia 1893 | Art Institute, Chicago
klimt: The Kiss - Gustav Klimt - Google Cultural Institute.jpg | El beso | Gustav Klimt | 1907-1908 | Belvedere, Viena
mucha: Alphonse Mucha - Advertisment for Job cigarettes, 1896.jpg | Cartel de papel de fumar Job | Alphonse Mucha | 1896 | litografía
turner: Turner - Rain, Steam and Speed - National Gallery file.jpg | Lluvia, vapor y velocidad | J. M. W. Turner | 1844 | National Gallery, Londres
lissitzky: Klinom Krasnym Bej Belych.JPG | Golpead a los blancos con la cuña roja | El Lissitzky | 1919-1920 | cartel en litografía
casa-batllo: Fachada Casa Batlló . Modernismo .Barcelona ..JPG | *Casa Batlló | Antoni Gaudí | 1904-1906 | Barcelona
metro: Paris (75018) Métro Abbesses Édicule Guimard.jpg | *Boca de metro de Abbesses | Hector Guimard | hacia 1900 | París
chrysler: View of Chrysler Building from Empire State Building, New York City, 20231001 1510 1364.jpg | *Edificio Chrysler | William Van Alen | 1928-1930 | Nueva York
benin: Benin Bronzes - British Museum - Joy of Museums (cropped).jpg | *Bronces de Benín | reino de Benín, actual Nigeria | siglos XVI-XVII | Museo Británico, Londres
prado: Museo del Prado 00 Fachada 1d.jpg | *Museo del Prado | Juan de Villanueva | desde 1785 | Madrid
tempietto: Tempietto del Bramante Vorderseite.jpg | *Templete de San Pietro in Montorio | Donato Bramante | hacia 1502 | Roma
boccioni: 'Unique Forms of Continuity in Space', 1913 bronze by Umberto Boccioni.jpg | Formas únicas de continuidad en el espacio | Umberto Boccioni | 1913 | MoMA, Nueva York
vitruvio: Da Vinci Vitruve Luc Viatour.jpg | El hombre de Vitruvio | Leonardo da Vinci | hacia 1490 | Galería de la Academia, Venecia
manos: Albrecht Dürer - Praying Hands, 1508 - Google Art Project.jpg | Manos que oran | Alberto Durero | 1508 | Albertina, Viena
liebre: Albrecht Dürer - Hare, 1502 - Google Art Project.jpg | Liebre joven | Alberto Durero | 1502 | Albertina, Viena
rinoceronte: Albrecht Dürer, The Rhinoceros, 1515, NGA 47903.jpg | El rinoceronte | Alberto Durero | 1515 | xilografía
melencolia: Melencolia I (Durero).jpg | Melencolia I | Alberto Durero | 1514 | grabado a buril
degas: Edgar Degas - The Star - Google Art Project.jpg | La estrella | Edgar Degas | hacia 1878 | pastel
schiele: Egon Schiele 079.jpg | Autorretrato con alquequenjes | Egon Schiele | 1912 | Museo Leopold, Viena
kollwitz: Käthe Kollwitz, Frau mit totem Kind, 1903, KKS2020-25, Statens Museum for Kunst.jpg | Mujer con niño muerto | Käthe Kollwitz | 1903 | aguafuerte
estrellas-d: Van Gogh Starry Night Drawing.jpg | La noche estrellada (dibujo a pluma) | Vincent van Gogh | 1889 |
amanjean: Seurat Aman-Jean.jpg | Aman-Jean | Georges Seurat | 1882-1883 | lápiz conté
fayum: Fayum egyptian funerary portrait 1627 NAMAthens.jpg | *Retrato funerario de El Fayum | Egipto romano | siglos I-III | Museo Arqueológico Nacional, Atenas
rigi: J. M. W. Turner - The Red Rigi - Google Art Project.jpg | El Rigi rojo | J. M. W. Turner | 1842 | acuarela
arbol-r: Piet Mondrian, 1908-10, Evening; Red Tree (Avond; De rode boom), oil on canvas, 70 x 99 cm, Gemeentemuseum Den Haag.jpg | El árbol rojo | Piet Mondrian | 1908-1910 | Kunstmuseum, La Haya
arbol-g: Piet Mondrian, 1911, Gray Tree (De grijze boom), oil on canvas, 79.7 x 109.1 cm, Gemeentemuseum Den Haag, Netherlands.jpg | El árbol gris | Piet Mondrian | 1911 | Kunstmuseum, La Haya
arbol-f: Blossoming apple tree, by Piet Mondriaan.jpg | Manzano en flor | Piet Mondrian | 1912 | Kunstmuseum, La Haya
klee: Die Zwitscher-Maschine (Twittering Machine), 1922 - Paul Klee.jpg | La máquina de gorjear | Paul Klee | 1922 | MoMA, Nueva York
morris: Morris Strawberry Thief 1883 detail.jpg | *«El ladrón de fresas», tela estampada | William Morris | 1883 |
epidauro: The great theater of Epidaurus, designed by Polykleitos the Younger in the 4th century BC, Sanctuary of Asklepeios at Epidaurus, Greece (14015010416).jpg | *Teatro de Epidauro | Policleto el Joven | siglo IV a. C. | Epidauro, Grecia
almagro: Corral de Comedias de Almagro.jpg | *Corral de comedias de Almagro | arquitectura teatral del Siglo de Oro | siglo XVII | Almagro, Ciudad Real
arlequin: SAND Maurice Masques et bouffons 01.jpg | *Arlequín, en «Masques et bouffons» | Maurice Sand | 1860 |
capitan: SAND Maurice Masques et bouffons 04.jpg | *El Doctor de la comedia del arte, en «Masques et bouffons» | Maurice Sand | 1860 |
cantigas: Cantigas musicians.jpg | *Músicos de las Cantigas de Santa María | taller de Alfonso X | siglo XIII | Biblioteca de El Escorial
alfonso: Alfonso X el Sabio y su corte.jpg | *Alfonso X y su corte | taller de Alfonso X | siglo XIII |
hildegarda: Hildegard von Bingen.jpg | *Hildegarda de Bingen recibe una visión | miniatura del Scivias | siglo XII |
manesse: Meister der Manessischen Liederhandschrift 004.jpg | *Miniatura del Códice Manesse | taller de Zúrich | hacia 1310 | Biblioteca de la Universidad, Heidelberg
virginal: Johannes Vermeer - Lady at the Virginal with a Gentleman, 'The Music Lesson' - Google Art Project.jpg | La lección de música | Johannes Vermeer | hacia 1662 | Royal Collection, Reino Unido
luisxiv: Ballet de la nuit 1653.jpg | *Luis XIV como Apolo en el «Ballet de la noche» | Henri de Gissey | 1653 |
consagracion: RiteofSpringDancers.jpg | *Bailarinas de «La consagración de la primavera» | autoría desconocida | 1913 | París
isadora: Isadora Duncan (grayscale).jpg | *Isadora Duncan | Arnold Genthe | hacia 1915-1918 |
beethoven: Beethoven.jpg | *Retrato de Beethoven | Joseph Karl Stieler | 1820 | Beethoven-Haus, Bonn
bach: Johann Sebastian Bach.jpg | *Retrato de Bach | Elias Gottlob Haussmann | 1746-1748 | Leipzig
mozart: Mozart family crop.jpg | *Leopold, Wolfgang y Nannerl Mozart | Louis Carrogis Carmontelle | hacia 1763 |
kitchener: 30a Sammlung Eybl Großbritannien. Alfred Leete (1882–1933) Britons (Kitchener) wants you (Briten Kitchener braucht Euch). 1914 (Nachdruck), 74 x 50 cm. (Slg.Nr. 552).jpg | *Cartel de reclutamiento británico | Alfred Leete | 1914 |
gutenberg: Gutenberg Bible, Lenox Copy, New York Public Library, 2009. Pic 01.jpg | *Biblia de Gutenberg | Johannes Gutenberg | hacia 1455 | Biblioteca Pública de Nueva York
florines: Rembrandt The Hundred Guilder Print.jpg | La estampa de los cien florines | Rembrandt | hacia 1648 | aguafuerte y punta seca
hermes: Hermes and the infant Dionysus by Praxiteles.jpg | Hermes con Dioniso niño | Praxíteles (o copia) | siglo IV a. C. | Museo Arqueológico, Olimpia
apoxiomeno: Apoxyomenos Pio-Clementino Inv1185.jpg | Apoxiómeno | Lisipo (copia romana) | original hacia 320 a. C. | Museos Vaticanos
naranco: Santa María del Naranco 2021.jpg | *Santa María del Naranco | arte asturiano, reinado de Ramiro I | hacia 848 | Oviedo
gloria: Pantocrator del pórtico de la Gloria en Santiago de Compostela.jpg | Pórtico de la Gloria (detalle) | Maestro Mateo | hacia 1188 | Catedral de Santiago
anunciacion: La Anunciación (Fra Angelico-Prado).jpg | La Anunciación | Fra Angelico | hacia 1426 | Museo del Prado
descendimiento: El Descendimiento, by Rogier van der Weyden, from Prado in Google Earth.jpg | El Descendimiento | Rogier van der Weyden | antes de 1443 | Museo del Prado
paraiso: Lorenzo ghiberti, porta del paradiso, 1425-52, 01 adamo ed eva-edit.jpg | Puertas del Paraíso (Adán y Eva) | Lorenzo Ghiberti | 1425-1452 | Museo dell'Opera del Duomo, Florencia
muhlberg: Carlos V en Mühlberg, by Titian, from Prado in Google Earth.jpg | Carlos V en la batalla de Mühlberg | Tiziano | 1548 | Museo del Prado
juni: Entierro de Cristo (Juan de Juni).jpg | Santo Entierro | Juan de Juni | 1541-1544 | Museo Nacional de Escultura, Valladolid
cristo-cana: Cristo de la Caña - Gregorio Fernández - Iglesia de la Santa Vera Cruz de Valladolid (1).jpg | Ecce Homo (Cristo de la Caña) | Gregorio Fernández | hacia 1623 | Iglesia de la Vera Cruz, Valladolid
murillo: Murillo immaculate conception.jpg | Inmaculada de Soult | Bartolomé Esteban Murillo | hacia 1678 | Museo del Prado
murillo-n: Bartolomé Esteban Perez Murillo 004.jpg | Niños comiendo uvas y melón | Bartolomé Esteban Murillo | hacia 1650 | Alte Pinakothek, Múnich
zurbaran: San Hugo en el refectorio de los cartujos.jpg | San Hugo en el refectorio de los cartujos | Francisco de Zurbarán | siglo XVII | Museo de Bellas Artes, Sevilla
ribera: José de Ribera 054.jpg | El martirio de san Felipe | José de Ribera | 1639 | Museo del Prado, Madrid
teodora: Mosaic of Theodora - Basilica San Vitale (Ravenna, Italy).jpg | *Mosaico de Teodora y su séquito | arte bizantino | hacia 547 | San Vital, Rávena
magos: La adoración de los Reyes Magos (Rubens, Prado).jpg | La adoración de los Magos | Pedro Pablo Rubens | 1609 y 1628-1629 | Museo del Prado
peeters: Clara Peeters - Presumed self-portrait with a vanitas still life and flowers in a glass vase.jpg | Vanitas, posible autorretrato | Clara Peeters (atribuida) | hacia 1610-1620 | colección particular
sanesteban: Iglesia San Esteban Salamanca.jpg | *Fachada de San Esteban, Salamanca | Juan de Álava y otros | siglos XVI y XVII | Salamanca
columpio: Joean Honoré Fragonard - The Swing.jpg | El columpio | Jean-Honoré Fragonard | hacia 1767 | Wallace Collection, Londres
marat: Death of Marat by David.jpg | La muerte de Marat | Jacques-Louis David | 1793 | Museos Reales de Bellas Artes, Bruselas
heno: John Constable - The Hay Wain (1821) - National Gallery.jpg | La carreta de heno | John Constable | 1821 | National Gallery, Londres
galette: Renoir, Pierre-Auguste - Dance at Le Moulin de la Galette, 1876.jpg | Baile en el Moulin de la Galette | Pierre-Auguste Renoir | 1876 | Museo de Orsay, París
burgueses: The Burghers of Calais MET DP221863.jpg | Los burgueses de Calais | Auguste Rodin | 1884-1889 | Museo Metropolitano, Nueva York
gris: Juan Gris - Portrait of Pablo Picasso - Google Art Project.jpg | Retrato de Picasso | Juan Gris | 1912 | Instituto de Arte de Chicago
tassel: Victor Horta Hotel Tassel.JPG | *Casa Tassel, fachada | Victor Horta | 1892-1893 | Bruselas
pantalone: SAND Maurice Masques et bouffons 06.jpg | Pantalone | Maurice Sand | 1860 | ilustración de «Masques et bouffons»
lira: Apollo black bird AM Delphi 8140.jpg | Apolo con la lira | cerámica griega | hacia 460 a. C. | Museo Arqueológico, Delfos
'''
# autoría de la foto cuando la ficha de Commons pone la de la obra
FOTO = {'teresa': 'Alvesgaspar', 'judit-c': 'Architas', 'discobolo': 'Valerio Perticone', 'doriforo': 'Marie-Lan Nguyen y Tetraktys', 'willendorf': 'Matthias Kabel', 'madura': 'Pierre André Leclercq'}
# reproducciones demasiado oscuras para una pantalla: se aclaran un poco
# parte de la foto que se usa (izquierda, arriba, derecha, abajo, de 0 a 1): fuera la casa de al lado
RECORTE = {'casa-batllo': (.2145, 0, 1, 1)}
CLARO = {'saturno': 1.4, 'antonieta': 1.25, 'meninas': 1.6, 'noche-r': 1.3, 'arnolfini': 1.25}
de = sys.argv[1]; os.makedirs(de, exist_ok=True); os.makedirs('data/arte', exist_ok=True)
def pide(u):
    for v in range(9):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(max(int(e.headers.get('Retry-After') or 0), 20 + 20 * v))
    raise SystemExit('Wikimedia sigue pidiendo esperar: vuelve a lanzarlo más tarde')
L = {}
for r in OBRAS.strip().split('\n'):
    k, x = r.split(': ', 1); c = [y.strip() for y in x.split('|')]; L[k] = c + [''] * (6 - len(c))
fi = de + '/fichas.json'; F = json.load(open(fi, encoding='utf8')) if os.path.exists(fi) else {}
falta = [c[0] for c in L.values() if c[0] not in F]
for i in range(0, len(falta), 30):
    T = falta[i:i + 30]; d = json.loads(pide('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(dict(action='query', format='json', redirects=1, titles='|'.join('File:' + t for t in T), prop='imageinfo', iiprop='url|size|extmetadata', iiurlwidth=1280))))
    n = {x['to']: x['from'] for x in d['query'].get('normalized', [])}
    for x in d['query'].get('redirects', []): n[x['to']] = n.get(x['from'], x['from'])
    for p in d['query']['pages'].values():
        if 'imageinfo' not in p: print('NO ESTÁ:', p['title']); continue
        q = p['imageinfo'][0]; m = q['extmetadata']; g = lambda c: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.get(c, {}).get('value', ''))).strip()
        F[n.get(p['title'], p['title'])[5:]] = dict(w=q['width'], h=q['height'], url=q['url'], mini=q.get('thumburl') or q['url'], pag=q['descriptionurl'], lic=g('LicenseShortName'), autor=g('Artist')[:90])
    json.dump(F, open(fi, 'w', encoding='utf8'), ensure_ascii=False, indent=1); time.sleep(6)
S = {}
for k, (a, t, au, f, l, la) in L.items():
    if a not in F: continue
    q = F[a]; ori = f'{de}/{k}.bin'; la = int(la or 1100)
    if not os.path.exists(ori):
        b = pide(q['url'] if la > 1300 and q['w'] * q['h'] < 4e7 else q['mini']); open(ori, 'wb').write(b); print('bajada', k, len(b) // 1024, 'KB', flush=True); time.sleep(3)
    we = f'data/arte/{k}.webp'
    if os.path.exists(we) and os.path.getmtime(we) > os.path.getmtime(ori): im = Image.open(we)
    else: im = Image.open(ori).convert('RGB'); im = im.crop([round(v * im.size[i % 2]) for i, v in enumerate(RECORTE[k])]) if k in RECORTE else im; im.thumbnail((la, la), Image.LANCZOS); g = CLARO.get(k, 1); im = im.point([round(255 * (v / 255) ** (1 / g)) for v in range(256)] * 3) if g != 1 else im; im.save(we, quality=76, method=6)
    libre = re.match(r'(Public domain|CC0|PDM|No restrictions)', q['lic'], re.I); S[k] = [*im.size, t, au, f, l, '' if libre else FOTO.get(k, q['autor']), '' if libre else q['lic'], q['pag']]
open('data/arte.js', 'w', encoding='utf8', newline='\n').write('/* Lo escribe herramientas/generar-arte.py. id: [ancho, alto, título, autoría, fecha, dónde está, autoría de la foto, licencia, página en Commons] */\nwindow.ARTE = {\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in S.items()) + '\n};\n')
print(len(S), 'obras,', sum(os.path.getsize(f'data/arte/{k}.webp') for k in S) // 1024, 'KB')
