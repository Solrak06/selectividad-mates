/* Ejercicios de Italiano. El formato, en js/ejercicios.js. */
EJER('italiano', String.raw`
# lettura
caso: *Ho comprato il burro e sono salito a casa.*
r: ¿Qué hizo? | Compró mantequilla y subió a casa | Compró un burro y salió de casa => *Burro* es mantequilla y *salire*, subir. | Compró mantequilla y salió de casa => Salir es *uscire*.
s: *Burro*: mantequilla. El animal es *asino*.
s: *Salire*: subir. *Sono salito*, he subido.
s: *Largo* es ancho; largo se dice *lungo*.
s: Las palabras más fáciles son las que más engañan.
clave: Si una palabra es igual que en español, compruébala dos veces.
vf: Rispondere
+ Conviene contestar con tus palabras => Copiar la frase entera baja la nota.
- «Guardare» quiere decir guardar => Es mirar. Guardar es *conservare* o *mettere via*.
- Una respuesta es verdadera si repite palabras del texto => Es la trampa más habitual.

# parole-che-girano
caso: *Non è antipatico, anzi, è gentilissimo.*
r: ¿Qué hace *anzi*? | Niega y va más allá | Añade otro defecto => Lo que viene es bueno. | Da la causa => Causa es *perché* o *siccome*.
s: Primero niega: no es antipático.
s: *Anzi*: al contrario, es más.
s: Después dice lo opuesto, y con más fuerza: es amabilísimo.
s: No tiene traducción de una sola palabra: elige al contrario o es más.
clave: *Anzi* gira la frase y sube la apuesta.
caza: Connettivi | ((Tuttavia)) anuncia un contraste. *Quindi* quiere decir [[aunque => así que => Aunque es *anche se*.]]. ((Siccome)) piove, resto a casa. *Eppure* se parece a [[por eso => y sin embargo => Es un giro.]]. *Infatti* quiere decir [[en fin => en efecto => Confirma lo anterior.]].

# grammatica
caso: *Quando Anna ___ (arrivare), noi ___ (mangiare).* Estabais a mitad de la cena.
r: ¿Qué falta? | è arrivata / mangiavamo | arrivava / abbiamo mangiato => El golpe es la llegada y la escena, la cena: es al revés. | ha arrivato / mangiavamo => *Arrivare* lleva *essere*.
s: La escena que dura: imperfetto, *mangiavamo*.
s: El golpe: passato prossimo.
s: *Arrivare* es movimiento: *essere*. *È arrivata*, en femenino por Anna.
clave: Escena, imperfetto. Golpe, passato prossimo.
caza: Ieri | Ieri [[sono mangiato => ho mangiato => *Mangiare* lleva *avere*.]] la pizza. Maria ((è andata)) al mare. Le ragazze sono [[partito => partite => Con *essere* concuerda: ellas.]]. ((Faceva)) molto caldo.
vf: Essere o avere
+ «Le ragazze sono partite» concuerda en femenino plural => Con *essere* el participio mira al sujeto.
- «Ho andato a scuola» es correcto => *Andare* lleva *essere*: *sono andato*.
- El imperfetto se usa para una acción única y terminada => Eso es el passato prossimo.

# congiuntivo
caso: *Se ___ (avere) più tempo, viaggerei di più.*
r hueco: Se [avessi] più tempo, viaggerei di più.
s: Es irreal: no tengo tiempo.
s: Detrás de *se*, congiuntivo imperfetto: *avessi*.
s: En la otra parte, condizionale: *viaggerei*.
s: *Se avrei* es un error muy conocido.
clave: *Se* con *avessi*; el resultado, con *-rei*.
caza: Penso che | Penso che Luca [[è => sia => *Penso che* pide congiuntivo.]] stanco. So che Luca ((è)) stanco. Credo che loro [[hanno => abbiano => Es una opinión.]] ragione. È importante che tu ((venga)). Voglio che tu mi [[ascolta => ascolti => Con *voglio che*, congiuntivo.]].
vf: Congiuntivo o indicativo
+ «Sono sicuro che è vero» lleva indicativo => Es una certeza.
- «Voglio che tu vieni» es correcto => Con *voglio che*, congiuntivo: *che tu venga*.
- El congiuntivo de «essere» para «lui» es «è» => Es *sia*.

# discorso-indiretto
caso: Marco ha detto: *«Verrò domani».*
r hueco: Marco ha detto che [sarebbe venuto] il giorno dopo.
s: El futuro, contado desde el pasado, no es condizionale simple en italiano.
s: Es condizionale composto: *sarebbe venuto*.
s: En español decimos vendría: aquí está la diferencia.
s: *Domani* pasa a *il giorno dopo*.
clave: Dijo que vendría: *ha detto che sarebbe venuto*.
caza: Adesso e fra poco | Estoy comiendo: [[sono mangiando => sto mangiando => Se usa *stare*.]]. Está a punto de llover: ((sta per piovere)). Acabo de llegar: ((sono appena arrivato)). Ha detto che [[è => era => Un paso atrás.]] stanco.

# articoli-plurali
caso: Pon el artículo: *___ studente, ___ amico, ___ libro.*
r: ¿Cuáles son? | lo / l' / il | il / il / il => Manda la primera letra: s con consonante pide *lo* y vocal pide *l'*. | lo / lo / il => Ante vocal, *lo* pierde la o: *l'*.
s: *Studente*: s y consonante, *lo*.
s: *Amico*: vocal, *l'*.
s: *Libro*: consonante normal, *il*.
s: En plural: *gli studenti, gli amici, i libri*.
clave: No mires la palabra entera: mira cómo empieza.
caza: Plurali e preposizioni | Il libro, [[gli => i => Plural de *il*.]] libri. La casa, le ((case)). Vado [[a il => al => Preposición y artículo se sueldan.]] cinema. Il cane è ((nel)) giardino. [[La mia madre => Mia madre => Con un familiar en singular no va artículo.]] è medico. ((La mia)) casa è piccola. La città, le [[cittè => città => Con acento final no cambia.]].

# ci-ne-cui
caso: *Quanti caffè bevi? ___ bevo due.*
r hueco: [Ne] bevo due.
s: Hablas de una cantidad de algo que ya se ha dicho.
s: *Ne* es de eso: bebo dos.
s: *Ci* sería un lugar o una cosa con *a*: *Vai a Roma? Ci vado domani*.
clave: Cantidad, *ne*. Lugar, *ci*.
caza: Che, cui, qualche | Il ragazzo [[cui => che => Es sujeto y no hay preposición.]] parla è mio cugino. Il ragazzo con ((cui)) parlo è mio cugino. Ho qualche [[amici => amico => *Qualche* va siempre en singular.]] a Roma. Ho ((alcuni amici)) a Roma. Ogni [[giorni => giorno => *Ogni* también en singular.]] corro.

# pronomi-periodo
caso: Responde: *Mi dai il libro?* Sí, te lo doy.
r hueco: Sì, [te lo] do.
s: *Ti* delante de *lo* cambia la vocal: *te*.
s: Dos palabras: *te lo*.
s: Con él o ella se sueldan: *glielo do*.
s: Vale para *lui*, *lei* y también *loro*.
clave: La i se vuelve e: *me lo, te lo, ce lo, ve lo*.
caza: Coppie | [[Mi lo => Me lo => La i pasa a e.]] dai? Le regalo un fiore: ((glielo)) regalo. A Luca [[lo lo => glielo => A él: *gli* más *lo*.]] dico io. ((Ce ne)) sono tre. Vi do le chiavi: [[vi le => ve le => Otra vez i por e.]] do.

# forme
caso: *A me ___ (piacere) i film italiani.*
r hueco: A me [piacciono] i film italiani.
s: El sujeto es lo que gusta: *i film*, plural.
s: *Piacere* en plural: *piacciono*.
s: Con uno: *mi piace il film*.
s: Funciona como gustar en español.
clave: Cuenta lo que gusta, no a quién le gusta.
caza: Confronti | Marco è più alto [[che => di => Se comparan dos personas.]] Luca. È più bello ((che)) utile. [[C'è => Ci sono => Son varios.]] tre gatti. ((C'è)) un gatto. Il giornale viene [[leggere => letto => *Venire* y participio: pasiva.]] da molti. Aspetto [[a l'autobus => l'autobus => *Aspettare* va sin preposición: *aspetto Marco*.]].

# connettivi
caso: *Sebbene ___ (essere) tardi, usciamo.*
r hueco: Sebbene [sia] tardi, usciamo.
s: *Sebbene* pide congiuntivo.
s: *Essere*, tercera: *sia*.
s: Con *anche se* iría en indicativo: *anche se è tardi*.
s: Con *nonostante* puede ir un nombre: *nonostante l'ora*.
clave: Las tres dicen aunque y cada una pide lo suyo.
caza: Causa e scopo | [[Perché => Siccome => Al principio de la frase, *siccome*.]] piove, resto qui. Grazie ((a te)) ho vinto. A causa [[la pioggia => della pioggia => *A causa di*.]] siamo in ritardo. Ti spiego tutto perché tu ((capisca)). Studio [[perché => per => Mismo sujeto: *per* e infinitivo.]] imparare.

# tempo-condizione
caso: *___ (Mangiare), siamo usciti.* Primero cenasteis.
r hueco: Dopo [aver mangiato], siamo usciti.
s: *Dopo* pide el infinitivo compuesto.
s: *Mangiare* lleva *avere*: *aver mangiato*.
s: Con *andare* sería *essere andato*.
s: *Prima di mangiare*, en cambio, va con infinitivo simple.
clave: Antes, simple. Después, compuesto.
caza: Mentre e purché | Ascolto musica [[leggere => leggendo => Gerundio: *-endo*.]]. Prima [[che => di => Mismo sujeto: *di* e infinitivo.]] uscire, chiudo la porta. ((Prima che)) arrivi, chiudo la porta. Ti aiuto, ((purché)) tu studi. Studia, [[purché => altrimenti => Si no.]] non passi.

# lessico
caso: Le dices a una amiga que se examina: *In bocca al lupo.*
r: ¿Qué contesta ella? | Crepi | Grazie mille => Se entiende, pero la fórmula tradicional es otra. | Buon appetito => Es para comer.
s: Palabra a palabra: en la boca del lobo.
s: Quiere decir mucha suerte.
s: Se contesta *crepi*, que muera el lobo.
s: Otra: *acqua in bocca*, guarda el secreto.
clave: Cada expresión tiene su respuesta: apréndelas juntas.
caza: Parole | *Nonno* es ((abuelo)) y *nono* es ((noveno)). El contrario de *fortunato* es ((sfortunato)). *La felicità* es [[masculino => femenino => Las acabadas en -ità.]]. *Avere le mani bucate* es [[ser tacaño => gastar sin medida => Manos con agujeros.]]. *Non vedo l'ora di* quiere decir [[no veo la hora => tengo muchas ganas de => Aunque se parezca, es positivo.]].

# temi
caso: *Alla maturità è stato promosso.*
r: ¿Qué le ha pasado? | Ha aprobado el examen final | Lo han ascendido en el trabajo => En la escuela, *promosso* es aprobado. | Ha suspendido el examen final => Sería *bocciato*.
s: *La maturità* es el examen de fin de instituto.
s: *Promosso*, aprobado. *Bocciato*, suspenso.
s: En una empresa sí querría decir ascendido: mira el contexto.
clave: El lugar decide el sentido de la palabra.
caza: Ambiente e schermi | El calentamiento global es ((il riscaldamento globale)). La recogida selectiva es ((la raccolta differenziata)). Malgastar es [[salvaguardare => sprecare => *Salvaguardare* es proteger.]]. Descargar es [[discaricare => scaricare => *Scaricare un'app*.]].
vf: Scuola e lavoro
+ «Il tirocinio» son las prácticas => También se dice *lo stage*.
- «Il cellulare» es una célula => Es el móvil.
- «Bocciato» quiere decir aprobado => Es suspenso.

# riassunto
caso: Texto: 200 palabras sobre un pueblo que abrió una biblioteca en una estación. Incluye el horario, el nombre del alcalde y que ahora hay tres veces más lectores.
r: ¿Qué se queda en el resumen? | La biblioteca y el aumento de lectores | El horario y el nombre del alcalde => Son detalles: no cambian la idea. | Tu opinión sobre las bibliotecas => En un resumen no se opina.
s: Pregunta qué se perdería si lo quitas.
s: Sin el horario se entiende todo. Sin el resultado, no.
s: Cambia listas por una palabra: *libri, giornali e riviste*, *letture*.
s: Escribe en presente y con tus palabras.
clave: Un resumen no recorta: sustituye.
vf: Dentro e fuori
+ Cada párrafo suele dar una sola línea => Su idea principal.
- Se pueden copiar frases enteras => Hay que decirlo con otras palabras.
- Los ejemplos son lo primero que se guarda => Son lo primero que se va.

# scrivere-un-testo
caso: Escribes a una oficina de turismo para pedir información.
r: ¿Cómo te despides? | Distinti saluti | Un bacione => Es para familia y amigos. | Ci vediamo => Es para quien vas a ver.
s: Apertura formal: *Gentile Signora* o *Spettabile ufficio*.
s: Tratamiento: *Lei*, con verbo en tercera persona.
s: Cierre: *Distinti saluti* o *Cordiali saluti*.
s: El registro se mantiene de principio a fin.
clave: La despedida tiene que llevar la misma ropa que el saludo.
caza: Cinque pezzi | La tesis va [[al final => al principio => En una opinión se dice pronto.]]. ((Inoltre)) añade un argumento. *È vero che*… va con ((tuttavia)). De 160 palabras, el desarrollo ocupa [[treinta => unas cien => Es la mayor parte.]]. *Insomma* sirve para [[empezar => cerrar => En resumen.]].
`);
