/* Formulario de Biología. El formato está en la cabecera de js/formulas.js. */
FORMULAS('biologia', String.raw`
## Metabolismo
# respiracion | Ecuación de la respiración celular; balance de la respiracion; respiracion aerobia de la glucosa | respiracion
$ \text{C}_6\text{H}_{12}\text{O}_6+6\,\text{O}_2\to6\,\text{CO}_2+6\,\text{H}_2\text{O}+\text{energía (ATP)}
~ respiracion|aerobi
# glucolisis | Balance de la glucólisis; ecuacion de la glucolisis | metabolismo
$ \text{glucosa}+2\,\text{NAD}^++2\,\text{ADP}+2\,\text{P}_i\to2\,\text{piruvato}+2\,\text{NADH}+2\,\text{ATP}+2\,\text{H}_2\text{O}
> En el citoplasma y sin oxígeno. Se gastan 2 ATP y se hacen 4: quedan 2.
~ glucolisis
# krebs | Balance del ciclo de Krebs; ciclo de krebs balance | metabolismo
$ \text{acetil-CoA}\to2\,\text{CO}_2+3\,\text{NADH}+\text{FADH}_2+\text{GTP}
> Por cada vuelta. Una glucosa da dos vueltas.
~ krebs
# piruvato | Descarboxilación del piruvato; paso de piruvato a acetil-coa | metabolismo
$ \text{piruvato}+\text{NAD}^++\text{CoA}\to\text{acetil-CoA}+\text{NADH}+\text{CO}_2
~ piruvato|acetil
# atp | Cuántos ATP da una glucosa; rendimiento energetico de la glucosa; balance de atp | respiracion
$ 1\ \text{NADH}\approx2{,}5\ \text{ATP},\qquad 1\ \text{FADH}_2\approx1{,}5\ \text{ATP},\qquad \text{glucosa}\approx30\text{–}32\ \text{ATP}
> Muchos libros redondean a 3 y 2, y les salen 36 o 38. Usa los de tu libro y di cuáles son.
~ \batp\b|rendimiento energetico
# fermentacion | Ecuaciones de la fermentación; fermentacion alcoholica y lactica | respiracion
$ \text{alcohólica: glucosa}\to2\,\text{etanol}+2\,\text{CO}_2+2\,\text{ATP}
$ \text{láctica: glucosa}\to2\,\text{ácido láctico}+2\,\text{ATP}
~ fermentacion
# fotosintesis | Ecuación de la fotosíntesis | fotosintesis
$ 6\,\text{CO}_2+6\,\text{H}_2\text{O}+\text{luz}\to\text{C}_6\text{H}_{12}\text{O}_6+6\,\text{O}_2
~ fotosintesis
# calvin | Balance del ciclo de Calvin; ciclo de calvin | fotosintesis
$ 6\,\text{CO}_2+18\,\text{ATP}+12\,\text{NADPH}\to\text{glucosa}+18\,\text{ADP}+12\,\text{NADP}^+
> Por cada $\text{CO}_2$: 3 ATP y 2 NADPH.
~ calvin
# fotolisis | Fotólisis del agua | fotosintesis
$ \text{H}_2\text{O}\to2\,\text{H}^++2\,e^-+\tfrac12\,\text{O}_2
~ fotolisis|fase luminosa
# beta | Balance de la beta-oxidación; vueltas de la beta oxidacion | metabolismo
$ \text{ácido graso de }n\text{ carbonos}:\ \frac n2\ \text{acetil-CoA},\quad \frac n2-1\ \text{vueltas}
= v=n/2-1
- v = vueltas ; n = carbonos del ácido graso
> Cada vuelta da 1 NADH y 1 $\text{FADH}_2$.
~ beta-?oxidacion|acido graso
## Moléculas
# monosacaridos | Fórmula general de los glúcidos; formula de los monosacaridos | glucidos-lipidos
$ \text{C}_n\text{H}_{2n}\text{O}_n
~ monosacarid|glucid
# enlaces | Agua que se suelta al unir piezas; enlace peptidico y glucosidico | proteinas
$ \text{moléculas de agua}=\text{piezas unidas}-1
= a=n-1
- a = moléculas de agua que salen ; n = piezas que se unen en una cadena
> Vale para aminoácidos, para azúcares y para nucleótidos en cadena abierta.
~ enlace (peptidico|glucosidico|o-glucosidico)|condensacion
# chargaff | Reglas de Chargaff; porcentaje de bases del adn; calcular el porcentaje de timina | genetica-molecular
$ A=T,\qquad G=C,\qquad A+G=50\,\%
= A+G=50
- A = adenina, igual que timina [%] ; G = guanina, igual que citosina [%]
> Solo si el ADN es de doble cadena.
~ chargaff|adenina|guanina|porcentaje[^.]{0,40}base
# puentes | Puentes de hidrógeno del ADN; numero de puentes de hidrogeno | genetica-molecular
$ \text{puentes}=2\,(A\text{–}T)+3\,(G\text{–}C)
= p=2*A+3*G
- p = puentes de hidrógeno ; A = parejas A–T ; G = parejas G–C
~ puentes de hidrogeno
# codones | Bases y aminoácidos; numero de aminoacidos de un arnm; codones | codigo-genetico
$ \text{aminoácidos}=\frac{\text{bases}}{3}-1
= a=b/3-1
- a = aminoácidos ; b = bases desde el AUG hasta el codón de parada, con los dos
> Se quita uno porque el de parada no pone aminoácido. $4^3=64$ codones posibles.
~ codon|aminoacido
# michaelis | Ecuación de Michaelis-Menten; velocidad de una enzima; km | enzimas
$ v=\frac{V_{\text{máx}}\,[S]}{K_M+[S]}
= v=Vmax*S/(KM+S)
- v = velocidad ; V_{max} = velocidad máxima ; S = concentración de sustrato ; K_M = constante de Michaelis
> $K_M$ es el sustrato con el que va a la mitad de la velocidad máxima: cuanto menor, más afinidad.
~ michaelis|\bkm\b|velocidad maxima|enzima
## Células
# mitosis | Cromosomas y ADN en la mitosis; cantidad de adn en el ciclo celular | division
$ 2n,2c\xrightarrow{\ S\ }2n,4c\xrightarrow{\text{mitosis}}2n,2c
> $n$ cuenta cromosomas y $c$, cantidad de ADN.
~ mitosis|ciclo celular|cromosomas
# meiosis | Cromosomas y ADN en la meiosis | meiosis
$ 2n,4c\xrightarrow{\text{meiosis I}}n,2c\xrightarrow{\text{meiosis II}}n,c
~ meiosis|gameto
# gametos-posibles | Número de gametos distintos; combinaciones de cromosomas en la meiosis; 2 elevado a n | meiosis
$ \text{gametos distintos}=2^n
= g=2^n
- g = gametos distintos ; n = parejas de cromosomas, o de genes en heterocigosis que van sueltos
> Sin contar el sobrecruzamiento. En una persona, $2^{23}$.
~ gametos
# bacterias | Crecimiento de una población de bacterias; crecimiento bacteriano | bacterias
$ N=N_0\cdot2^{t/g}
= N=N0*2^(t/g)
- N = bacterias al final ; N_0 = bacterias al principio ; t = tiempo [min] ; g = tiempo que tardan en dividirse [min]
~ crecimiento[^.]{0,40}bacteri|bacterias[^.]{0,60}(minutos|dividen)
# pcr | Copias en una PCR; numero de copias de la pcr | biotecnologia
$ N=N_0\cdot2^{\,c}
= N=N0*2^c
- N = copias al final ; N_0 = copias al principio 1 ; c = ciclos
~ \bpcr\b
## Herencia
# mendel | Proporciones de Mendel; leyes de mendel proporciones; cruce de dos heterocigotos | herencia
$ Aa\times Aa\to1\,AA:2\,Aa:1\,aa\quad(3:1\text{ en el aspecto})
> $AA\times aa$: todos $Aa$. $Aa\times aa$, el cruce de prueba: mitad y mitad.
~ mendel|heterocig|homocig|cruz|alelo
# dihibrido | Proporción del dihíbrido; 9 3 3 1; tercera ley de mendel | herencia-especial
$ AaBb\times AaBb\to9:3:3:1
~ dihibrid|dos caracteres|9:3:3:1
# sangre | Grupos sanguíneos; genotipos de los grupos sanguineos | herencia-especial
$ \text{A}:I^AI^A,\,I^Ai\quad \text{B}:I^BI^B,\,I^Bi\quad \text{AB}:I^AI^B\quad \text{0}:ii
~ grupo sanguineo|sangre
# ligado-x | Herencia ligada al sexo; daltonismo y hemofilia genotipos | ligada-sexo
$ X^DX^d\times X^DY\to X^DX^D,\ X^DX^d,\ X^DY,\ X^dY
> Una madre portadora y un padre sano: la mitad de los hijos varones, afectados; ninguna hija lo está.
~ daltonismo|hemofilia|ligad
# hardy | Ley de Hardy-Weinberg; frecuencias alelicas; equilibrio de hardy-weinberg | evolucion
$ p+q=1,\qquad p^2+2pq+q^2=1
= p+q=1
- p = frecuencia de un alelo ; q = frecuencia del otro
> $p^2$ y $q^2$ son los homocigotos y $2pq$ los heterocigotos.
~ hardy|frecuencias? (alelica|genica)
# aumento | Aumentos de una micrografía; escala de una imagen de microscopio; tamaño real en una micrografia | celula
$ \text{tamaño real}=\frac{\text{tamaño en la foto}}{\text{aumentos}}
= R=F/A
- R = tamaño real [mm] ; F = tamaño en la foto [mm] ; A = aumentos
~ aumentos|micrografia|escala
`);
