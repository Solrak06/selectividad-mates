/* Formulario de Física. El formato está en la cabecera de js/formulas.js. */
FORMULAS('fisica', String.raw`
## Campo gravitatorio
# gravitacion | Ley de la gravitación universal; ley de newton de la gravitacion; fuerza gravitatoria; fuerza entre dos masas; fuerza de atraccion entre dos masas | campo-gravitatorio
$ F=G\,\frac{M\,m}{r^2}
= F=G*M*m/r^2
- F = fuerza de atracción [N] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = una masa [kg] ; m = la otra masa [kg] ; r = distancia entre los centros [m]
> La distancia va de centro a centro: a una altura $h$, $r=R+h$.
~ gravitacion universal|fuerza (gravitatoria|de atraccion)|atra(e|ccion)[^.]{0,60}masas?
# campo-g | Campo gravitatorio; intensidad del campo gravitatorio; gravedad de un planeta; aceleracion de la gravedad; gravedad en la superficie | campo-gravitatorio
$ g=\frac{G\,M}{r^2}
= g=G*M/r^2
- g = intensidad del campo, o gravedad [m/s²] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa que crea el campo [kg] ; r = distancia al centro [m]
> En la superficie, $r=R$ y sale $g_0$.
~ campo gravitatorio|(aceleracion|intensidad) de la gravedad|gravedad en (la|su) superficie|gravedad superficial
# g-altura | Gravedad a una altura; variacion de la gravedad con la altura; g a una altura h | campo-gravitatorio
$ g=g_0\left(\frac{R}{R+h}\right)^2
= g=g0*(R/(R+h))^2
- g = gravedad a esa altura [m/s²] ; g_0 = gravedad en la superficie [m/s²] 9.8 ; R = radio del planeta [m] ; h = altura [m]
~ altura[^.]{0,80}(gravedad|peso)|(gravedad|peso)[^.]{0,80}altura
# gm | Cambiar GM por gR²; gm igual a g0 r2; relacion entre gm y la gravedad | campo-gravitatorio
$ G\,M=g_0\,R^2
> Cuando el enunciado no da ni $G$ ni la masa del planeta.
~ (dato|datos)[^$]{0,120}g ?=? ?9[,.]8
# peso | Peso; formula del peso; relacion entre peso y masa | campo-gravitatorio
$ P=m\,g
= P=m*g
- P = peso [N] ; m = masa [kg] ; g = gravedad [m/s²] 9.8
~ \bpesos?\b|cuanto pesa
# superposicion-g | Principio de superposición; campo de varias masas; campo total de dos masas | potencial-gravitatorio
$ \vec g_{\text{total}}=\vec g_1+\vec g_2+\dots,\qquad V_{\text{total}}=V_1+V_2+\dots
> El campo se suma como vector, con sus componentes. El potencial es un número: se suma con su signo.
~ (dos|tres|cuatro) (masas|cuerpos|esferas|planetas|estrellas)|particulas[^.]{0,40}\bmasas?\b[^.]{0,80}(situad|fij|vertices|puntos?)
# potencial-g | Potencial gravitatorio | potencial-gravitatorio
$ V=-\frac{G\,M}{r}
= V=-G*M/r
- V = potencial gravitatorio [J/kg] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa que crea el campo [kg] ; r = distancia al centro [m]
~ potencial gravitatorio
# ep-gravitatoria | Energía potencial gravitatoria; energia potencial de una masa en el campo gravitatorio | potencial-gravitatorio
$ E_p=-\frac{G\,M\,m}{r}
= Ep=-G*M*m/r
- E_p = energía potencial [J] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa que crea el campo [kg] ; m = masa colocada en él [kg] ; r = distancia al centro [m]
> Vale 0 en el infinito y es negativa en los demás sitios. $mgh$ solo sirve cerca del suelo.
~ energia potencial gravitatoria|energia potencial[^.]{0,40}(satelite|planeta|orbita)
# ep-cerca | Energía potencial cerca del suelo; energia potencial; mgh | potencial-gravitatorio
$ E_p=m\,g\,h
= Ep=m*g*h
- E_p = energía potencial [J] ; m = masa [kg] ; g = gravedad [m/s²] 9.8 ; h = altura [m]
# trabajo-campo-g | Trabajo del campo gravitatorio; trabajo para mover una masa | potencial-gravitatorio
$ W_{A\to B}=-\Delta E_p=m\,(V_A-V_B)
> Positivo si lo hace el campo; negativo si lo tienes que hacer tú.
~ trabajo[^.]{0,120}(masa|campo gravitatorio|desplaza|traslad)
# conservacion-g | Conservación de la energía en el campo gravitatorio; velocidad de impacto; velocidad con la que llega al suelo | potencial-gravitatorio
$ \frac12mv_1^2-\frac{GMm}{r_1}=\frac12mv_2^2-\frac{GMm}{r_2}
> Para caídas y lanzamientos desde muy arriba. La masa del cuerpo se simplifica.
~ (velocidad|rapidez)[^.]{0,80}(impact|llega|choca|superficie|altura)|se (lanza|deja caer|suelta)[^.]{0,80}(superficie|altura|planeta|tierra)
# velocidad-orbital | Velocidad orbital; velocidad de un satelite; velocidad en una orbita circular | orbitas
$ v=\sqrt{\frac{G\,M}{r}}
= v=sqrt(G*M/r)
- v = velocidad en la órbita [m/s] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg] ; r = radio de la órbita [m]
> Sale de igualar la fuerza gravitatoria a la centrípeta. No depende de la masa del satélite.
~ satelite|orbita
# periodo-orbital | Periodo orbital; periodo de un satelite; periodo de una orbita | orbitas
$ T=\frac{2\pi r}{v}=2\pi\sqrt{\frac{r^3}{G\,M}}
= T=2*pi*sqrt(r^3/(G*M))
- T = periodo [s] ; r = radio de la órbita [m] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg]
~ (satelite|orbita|planeta|luna)[^.]{0,160}(periodo|vueltas?|tarda|horas|dias)|(periodo|vueltas?)[^.]{0,120}(satelite|orbita|planeta)|geoestacionari
# geoestacionario | Radio de la órbita geoestacionaria; altura de un satelite geoestacionario | orbitas
$ r=\sqrt[3]{\frac{G\,M\,T^2}{4\pi^2}}
= r=(G*M*T^2/(4*pi^2))^(1/3)
- r = radio de la órbita [m] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg] 5.97e24 ; T = periodo [s] 86400
> La altura sobre el suelo es $h=r-R$.
~ geoestacionari|geosincron
# kepler2 | Segunda ley de Kepler; conservacion del momento angular; velocidad en el afelio y en el perihelio | orbitas
$ r_a\,v_a=r_p\,v_p
= ra*va=rp*vp
- r_a = distancia en el afelio [m] ; v_a = velocidad en el afelio [m/s] ; r_p = distancia en el perihelio [m] ; v_p = velocidad en el perihelio [m/s]
~ afelio|perihelio|apogeo|perigeo|momento angular|segunda ley de kepler|elipti
# kepler3 | Tercera ley de Kepler; leyes de kepler | orbitas
$ \frac{T_1^2}{r_1^3}=\frac{T_2^2}{r_2^3}=\frac{4\pi^2}{G\,M}
= T1^2/r1^3=T2^2/r2^3
- T_1 = periodo del primero [s] ; r_1 = radio de su órbita [m] ; T_2 = periodo del segundo [s] ; r_2 = radio de su órbita [m]
> Dos cuerpos que giran alrededor del mismo astro. Se pueden usar años y unidades astronómicas si los dos van igual.
~ kepler|dos (satelites|planetas|lunas)|(satelites|planetas|lunas) [^.]{0,40}\by\b
# momento-angular | Momento angular; formula del momento angular | orbitas
$ L=m\,v\,r\,\sin\alpha
= L=m*v*r*sin(alpha)
- L = momento angular [kg·m²/s] ; m = masa [kg] ; v = velocidad [m/s] ; r = distancia al centro [m] ; \alpha = ángulo entre r y v [°] 90
~ momento angular
# energia-orbital | Energía mecánica de un satélite; energia total en una orbita; energia de un satelite en orbita | energia-orbital
$ E_m=-\frac{G\,M\,m}{2\,r}
= Em=-G*M*m/(2*r)
- E_m = energía mecánica [J] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg] ; m = masa del satélite [kg] ; r = radio de la órbita [m]
> Es la mitad de la potencial, y la cinética es esa misma cantidad en positivo.
~ energia (mecanica|total)[^.]{0,80}(satelite|orbita)|(satelite|orbita)[^.]{0,120}energia|cambi[^.]{0,30}orbita
# poner-orbita | Energía para poner un satélite en órbita; energia de satelizacion; energia para cambiar de orbita | energia-orbital
$ E=G\,M\,m\left(\frac1R-\frac{1}{2r}\right)
= E=G*M*m*(1/R-1/(2*r))
- E = energía que hay que dar [J] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg] ; m = masa del satélite [kg] ; R = radio del planeta [m] ; r = radio de la órbita [m]
> Desde la superficie, sin contar el giro del planeta. Para pasar de una órbita a otra: $\Delta E=\frac{GMm}{2}\left(\frac1{r_1}-\frac1{r_2}\right)$.
~ (poner|colocar|situar|lanzar)[^.]{0,60}orbita|satelizacion|energia[^.]{0,60}(necesari|minima|suministr|aport|comunic)[^.]{0,80}(satelite|orbita)
# escape | Velocidad de escape | energia-orbital
$ v_e=\sqrt{\frac{2\,G\,M}{R}}
= ve=sqrt(2*G*M/R)
- v_e = velocidad de escape [m/s] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa del planeta [kg] ; R = radio del planeta [m]
~ velocidad de escape|escapar? (de|del|al)
# densidad-planeta | Masa de un planeta con su densidad; densidad de un planeta; volumen de una esfera | campo-gravitatorio
$ M=\frac43\pi R^3\rho
= M=4/3*pi*R^3*rho
- M = masa [kg] ; R = radio [m] ; \rho = densidad [kg/m³]
~ (planeta|estrella|asteroide|luna|tierra)[^$]{0,200}densidad|densidad[^$]{0,120}(planeta|estrella|asteroide|terrestre)
# schwarzschild | Radio de Schwarzschild; radio de un agujero negro | cosmologia
$ R_s=\frac{2\,G\,M}{c^2}
= Rs=2*G*M/c^2
- R_s = radio del horizonte [m] ; G = constante de gravitación universal [N·m²/kg²] 6.67e-11 ; M = masa [kg] ; c = velocidad de la luz [m/s] 3e8
~ agujero negro|schwarzschild
# hubble | Ley de Hubble; ley de hubble-lemaitre; expansion del universo | universo
$ v=H_0\,d
= v=H0*d
- v = velocidad de alejamiento [km/s] ; H_0 = constante de Hubble [km/(s·Mpc)] 70 ; d = distancia [Mpc]
~ hubble|galaxia[^.]{0,60}aleja
# corrimiento | Corrimiento al rojo; desplazamiento al rojo | universo
$ z=\frac{\lambda_{\text{obs}}-\lambda_0}{\lambda_0}\approx\frac vc
= z=(lambdaobs-lambda0)/lambda0
- z = corrimiento al rojo ; \lambda_{obs} = longitud de onda que llega [nm] ; \lambda_0 = longitud de onda que salió [nm]
~ corrimiento al rojo|desplazamiento al rojo
## Campo eléctrico
# coulomb | Ley de Coulomb; fuerza electrica; fuerza entre dos cargas; fuerza electrostatica | campo-electrico
$ F=K\,\frac{|q_1\,q_2|}{r^2}
= F=K*q1*q2/r^2
- F = fuerza [N] ; K = constante de Coulomb [N·m²/C²] 9e9 ; q_1 = una carga, sin signo [C] ; q_2 = la otra, sin signo [C] ; r = distancia entre ellas [m]
> El signo de las cargas dice si se atraen o se repelen; en la cuenta van en positivo.
~ coulomb|fuerza electr|cargas? (puntual|electrica)|cargas?[^.]{0,80}(repel|atraen)|(dos|tres|cuatro) cargas
# campo-e | Campo eléctrico de una carga; intensidad del campo electrico; campo electrico; campo creado por una carga puntual | campo-electrico
$ E=K\,\frac{|Q|}{r^2}
= E=K*Q/r^2
- E = campo eléctrico [N/C] ; K = constante de Coulomb [N·m²/C²] 9e9 ; Q = carga que lo crea, sin signo [C] ; r = distancia [m]
> Sale de las cargas positivas y entra en las negativas. Con varias, se suman como vectores.
~ campo electrico|campo electrostatico|cargas? (puntual|electrica)|(dos|tres|cuatro) cargas
# fuerza-e | Fuerza de un campo eléctrico sobre una carga; fuerza sobre una carga en un campo electrico | campo-electrico
$ \vec F=q\,\vec E
= F=q*E
- F = fuerza [N] ; q = carga [C] ; E = campo eléctrico [N/C]
~ campo electrico (uniforme|constante)|(fuerza|aceleracion)[^.]{0,80}(electron|proton|carga)
# potencial-e | Potencial eléctrico; potencial de una carga; potencial electrostatico | campo-electrico
$ V=K\,\frac Qr
= V=K*Q/r
- V = potencial [V] ; K = constante de Coulomb [N·m²/C²] 9e9 ; Q = carga, con su signo [C] ; r = distancia [m]
> No es un vector: con varias cargas se suman los números, cada uno con su signo.
~ potencial (electr|en el punto|en un punto|en el origen|en \w\b)|diferencia de potencial|cargas? puntual
# ep-e | Energía potencial eléctrica; energia potencial de dos cargas; energia electrostatica | campo-electrico
$ E_p=K\,\frac{Q\,q}{r}
= Ep=K*Q*q/r
- E_p = energía potencial [J] ; K = constante de Coulomb [N·m²/C²] 9e9 ; Q = una carga, con signo [C] ; q = la otra, con signo [C] ; r = distancia [m]
~ energia potencial (electr|del sistema|de la carga)|energia electrostatica
# trabajo-e | Trabajo eléctrico; trabajo para mover una carga; trabajo del campo electrico | campo-electrico
$ W_{A\to B}=q\,(V_A-V_B)
= W=q*(VA-VB)
- W = trabajo que hace el campo [J] ; q = carga, con signo [C] ; V_A = potencial de salida [V] ; V_B = potencial de llegada [V]
> El que hace una fuerza de fuera es el mismo con el signo cambiado.
~ trabajo[^.]{0,160}(carga|electron|proton|campo)|(carga|electron|proton)[^.]{0,120}trabajo
# campo-uniforme | Diferencia de potencial en un campo uniforme; relacion entre campo y potencial; campo entre dos placas | campo-electrico
$ \Delta V=E\,d
= DeltaV=E*d
- \Delta V = diferencia de potencial [V] ; E = campo eléctrico [V/m] ; d = distancia en la dirección del campo [m]
~ placas|campo electrico (uniforme|constante)|condensador|laminas
# acelerar-carga | Velocidad de una carga acelerada por una diferencia de potencial; energia cinetica de una carga acelerada | campo-electrico
$ \frac12\,m\,v^2=|q|\,\Delta V
= m*v^2/2=q*DeltaV
- m = masa de la partícula [kg] ; v = velocidad que alcanza [m/s] ; q = carga, sin signo [C] ; \Delta V = diferencia de potencial [V]
~ (acelera|partiendo del reposo|parte del reposo)[^.]{0,120}(potencial|voltios|\bk?v\b)|diferencia de potencial[^.]{0,100}(acelera|velocidad)
# flujo-e | Flujo eléctrico; flujo del campo electrico | gauss
$ \Phi=E\,S\,\cos\alpha
= Phi=E*S*cos(alpha)
- \Phi = flujo [N·m²/C] ; E = campo eléctrico [N/C] ; S = superficie [m²] ; \alpha = ángulo entre el campo y la perpendicular a la superficie [°]
~ flujo (del campo )?electr
# gauss | Teorema de Gauss; ley de gauss | gauss
$ \Phi=\oint\vec E\cdot d\vec S=\frac{Q_{\text{int}}}{\varepsilon_0}
= Phi=Q/epsilon0
- \Phi = flujo por una superficie cerrada [N·m²/C] ; Q = carga que queda dentro [C] ; \varepsilon_0 = permitividad del vacío [C²/(N·m²)] 8.85e-12
> Solo cuenta la carga de dentro. $K=\frac{1}{4\pi\varepsilon_0}$.
~ gauss|(esfera|hilo|lamina|distribucion)[^.]{0,50}cargad|densidad (superficial|lineal|volumetrica) de carga
# campo-hilo-e | Campo eléctrico de un hilo infinito | gauss
$ E=\frac{\lambda}{2\pi\varepsilon_0\,r}
= E=lambda/(2*pi*epsilon0*r)
- E = campo eléctrico [N/C] ; \lambda = carga por metro [C/m] ; \varepsilon_0 = permitividad del vacío [C²/(N·m²)] 8.85e-12 ; r = distancia al hilo [m]
~ (hilo|linea|alambre)[^.]{0,60}(cargad|densidad)|densidad lineal
# campo-plano-e | Campo eléctrico de un plano infinito; campo de una lamina cargada | gauss
$ E=\frac{\sigma}{2\,\varepsilon_0}
= E=sigma/(2*epsilon0)
- E = campo eléctrico [N/C] ; \sigma = carga por metro cuadrado [C/m²] ; \varepsilon_0 = permitividad del vacío [C²/(N·m²)] 8.85e-12
> No depende de la distancia. Entre dos placas con cargas opuestas es el doble, $\sigma/\varepsilon_0$.
~ (plano|lamina|placa)[^.]{0,60}(cargad|densidad|infinit)|densidad superficial
# campo-esfera-e | Campo eléctrico de una esfera cargada; campo dentro de una esfera | gauss
$ \text{fuera: }E=\frac{K\,Q}{r^2},\qquad \text{dentro, si la carga está repartida: }E=\frac{K\,Q\,r}{R^3}
- R = radio de la esfera ; r = distancia al centro
> En una esfera conductora, o en una corteza, el campo de dentro es 0.
~ esfera[^.]{0,80}(cargad|carga|radio)
## Campo magnético e inducción
# lorentz | Fuerza de Lorentz; ley de lorentz; fuerza magnetica sobre una carga; fuerza sobre una carga en movimiento | campo-magnetico
$ \vec F=q\,(\vec v\times\vec B),\qquad F=|q|\,v\,B\,\sin\alpha
= F=q*v*B*sin(alpha)
- F = fuerza magnética [N] ; q = carga, sin signo [C] ; v = velocidad [m/s] ; B = campo magnético [T] ; \alpha = ángulo entre v y B [°] 90
> Perpendicular a los dos. Si hay también campo eléctrico, se le suma $q\vec E$.
~ (electron|proton|carga|particula|ion)[^.]{0,200}campo magnetico|campo magnetico[^.]{0,200}(electron|proton|carga|particula|ion\b)
# radio-magnetico | Radio de la trayectoria en un campo magnético; radio de giro de una carga; radio de la circunferencia en un campo magnetico | campo-magnetico
$ R=\frac{m\,v}{|q|\,B}
= R=m*v/(q*B)
- R = radio de la trayectoria [m] ; m = masa [kg] ; v = velocidad [m/s] ; q = carga, sin signo [C] ; B = campo magnético [T]
> Sale de igualar la fuerza magnética a la centrípeta, con la velocidad perpendicular al campo.
~ (radio|trayectoria|circunferencia|circular|orbita)[^.]{0,120}(campo magnetico|magnetico)|campo magnetico[^.]{0,200}(radio|trayectoria|circunferencia|circular)
# periodo-magnetico | Periodo de una carga en un campo magnético; frecuencia de ciclotron | campo-magnetico
$ T=\frac{2\pi\,m}{|q|\,B}
= T=2*pi*m/(q*B)
- T = periodo [s] ; m = masa [kg] ; q = carga, sin signo [C] ; B = campo magnético [T]
> No depende de la velocidad.
~ ciclotron|(periodo|frecuencia|vuelta)[^.]{0,120}(campo magnetico|magnetico)|campo magnetico[^.]{0,200}(periodo|frecuencia|vuelta)
# selector | Selector de velocidades; campo electrico y magnetico cruzados | campo-magnetico
$ v=\frac EB
= v=E/B
- v = velocidad que pasa sin desviarse [m/s] ; E = campo eléctrico [V/m] ; B = campo magnético [T]
~ selector|no se desvi|sin desvi|no sufra desvi|campo electrico[^.]{0,80}campo magnetico
# fuerza-hilo | Ley de Laplace; fuerza magnetica sobre un conductor; fuerza sobre un hilo con corriente | campo-magnetico
$ F=I\,L\,B\,\sin\alpha
= F=I*L*B*sin(alpha)
- F = fuerza [N] ; I = intensidad [A] ; L = longitud del hilo [m] ; B = campo magnético [T] ; \alpha = ángulo entre el hilo y B [°] 90
~ (hilo|conductor|cable|varilla|alambre)[^.]{0,160}(campo magnetico|fuerza)
# campo-hilo | Campo magnético de un hilo; campo magnetico creado por una corriente; ley de biot y savart; ley de ampere | corrientes
$ B=\frac{\mu_0\,I}{2\pi\,r}
= B=mu0*I/(2*pi*r)
- B = campo magnético [T] ; \mu_0 = permeabilidad del vacío [T·m/A] 1.25663706e-6 ; I = intensidad [A] ; r = distancia al hilo [m]
> El sentido lo da la mano derecha: el pulgar con la corriente, los dedos con el campo.
~ (hilo|conductor|cable|corriente)s?[^.]{0,160}(rectiline|paralel|indefinid|infinit|campo magnetico)
# campo-espira | Campo magnético en el centro de una espira | corrientes
$ B=\frac{\mu_0\,I}{2\,R}
= B=mu0*I/(2*R)
- B = campo magnético en el centro [T] ; \mu_0 = permeabilidad del vacío [T·m/A] 1.25663706e-6 ; I = intensidad [A] ; R = radio de la espira [m]
> Con $N$ vueltas juntas, multiplicado por $N$.
~ espira[^.]{0,120}(corriente|intensidad)[^.]{0,120}(centro|campo)|centro de (la|una) espira
# solenoide | Campo magnético de un solenoide; campo de una bobina | corrientes
$ B=\frac{\mu_0\,N\,I}{L}
= B=mu0*N*I/L
- B = campo magnético dentro [T] ; \mu_0 = permeabilidad del vacío [T·m/A] 1.25663706e-6 ; N = número de vueltas ; I = intensidad [A] ; L = longitud de la bobina [m]
~ solenoide|bobina[^.]{0,80}(longitud|largo|corriente)
# fuerza-hilos | Fuerza entre dos hilos paralelos; fuerza por unidad de longitud entre dos corrientes; definicion de amperio | corrientes
$ \frac FL=\frac{\mu_0\,I_1\,I_2}{2\pi\,d}
= F/L=mu0*I1*I2/(2*pi*d)
- F = fuerza [N] ; L = longitud del tramo [m] 1 ; \mu_0 = permeabilidad del vacío [T·m/A] 1.25663706e-6 ; I_1 = una intensidad [A] ; I_2 = la otra [A] ; d = distancia entre los hilos [m]
> Corrientes en el mismo sentido se atraen; en sentido contrario, se repelen.
~ (dos|tres) (hilos|conductores|cables|corrientes)|fuerza por unidad de longitud
# flujo-b | Flujo magnético; flujo del campo magnetico | induccion
$ \Phi=N\,B\,S\,\cos\alpha
= Phi=N*B*S*cos(alpha)
- \Phi = flujo magnético [Wb] ; N = número de vueltas 1 ; B = campo magnético [T] ; S = superficie de la espira [m²] ; \alpha = ángulo entre B y la perpendicular a la espira [°] 0
~ flujo magnetico|flujo[^.]{0,40}espira|espira|bobina[^.]{0,80}espiras
# faraday | Ley de Faraday-Lenz; ley de faraday; ley de lenz; fuerza electromotriz inducida; fem inducida | induccion
$ \varepsilon=-\frac{d\Phi}{dt},\qquad \varepsilon_{\text{media}}=-\frac{\Delta\Phi}{\Delta t}
= epsilon=-DeltaPhi/Deltat
- \varepsilon = fuerza electromotriz [V] ; \Delta\Phi = cambio de flujo [Wb] ; \Delta t = tiempo [s]
> El signo menos es la ley de Lenz: la corriente se opone al cambio.
~ (fuerza electromotriz|fem|f\.e\.m|corriente) inducida|faraday|lenz|induc(e|cion)|fuerza electromotriz
# barra | Fem en una barra que se mueve; varilla que se mueve en un campo magnetico | induccion
$ \varepsilon=B\,L\,v
= epsilon=B*L*v
- \varepsilon = fuerza electromotriz [V] ; B = campo magnético [T] ; L = longitud de la barra [m] ; v = velocidad [m/s]
~ (varilla|barra|conductor)[^.]{0,160}(desliza|mueve|desplaza|velocidad)
# ohm | Ley de Ohm; intensidad inducida | induccion
$ I=\frac VR
= I=V/R
- I = intensidad [A] ; V = tensión, o fem [V] ; R = resistencia [Ω]
~ resistencia|ohmios?|intensidad de (la )?corriente inducida
# alternador | Fem de un alternador; fuerza electromotriz de una espira que gira; corriente alterna | alternador
$ \varepsilon=N\,B\,S\,\omega\,\sin(\omega t),\qquad \varepsilon_{\text{máx}}=N\,B\,S\,\omega
= epsilonmax=N*B*S*omega
- \varepsilon_{max} = fem máxima [V] ; N = número de vueltas ; B = campo magnético [T] ; S = superficie [m²] ; \omega = velocidad angular [rad/s]
~ (espira|bobina)[^.]{0,120}(gira|rota)|alternador|generador
# transformador | Transformador; relacion de transformacion; formula del transformador | alternador
$ \frac{V_1}{V_2}=\frac{N_1}{N_2}=\frac{I_2}{I_1}
= V1/V2=N1/N2
- V_1 = tensión del primario [V] ; V_2 = tensión del secundario [V] ; N_1 = vueltas del primario ; N_2 = vueltas del secundario
~ transformador|primario|secundario
## Movimiento armónico
# mas-posicion | Ecuación del movimiento armónico simple; posicion en el mas; ecuacion del mas; elongacion | mas
$ x=A\,\sin(\omega t+\varphi_0)
- x = elongación [m] ; A = amplitud [m] ; \omega = pulsación [rad/s] ; \varphi_0 = fase inicial [rad]
> Con la calculadora en radianes. Si empieza en el extremo, sale más corto con coseno.
~ movimiento armonico|\bm\. ?a\. ?s\b|oscilador|oscila|muelle|resorte
# mas-velocidad | Velocidad en el movimiento armónico; velocidad maxima del mas; velocidad del mas | mas
$ v=A\,\omega\,\cos(\omega t+\varphi_0)=\pm\,\omega\sqrt{A^2-x^2},\qquad v_{\text{máx}}=A\,\omega
= v=omega*sqrt(A^2-x^2)
- v = velocidad [m/s] ; \omega = pulsación [rad/s] ; A = amplitud [m] ; x = elongación [m] 0
~ (armonico|oscila|muelle|resorte|vibra)[^$]{0,300}velocidad|velocidad[^$]{0,200}(armonico|oscila|muelle|resorte)
# mas-aceleracion | Aceleración en el movimiento armónico; aceleracion maxima del mas; aceleracion del mas | mas
$ a=-\omega^2\,x,\qquad a_{\text{máx}}=A\,\omega^2
= a=-omega^2*x
- a = aceleración [m/s²] ; \omega = pulsación [rad/s] ; x = elongación [m]
~ (armonico|oscila|muelle|resorte|vibra)[^$]{0,300}aceleracion|aceleracion[^$]{0,200}(armonico|oscila|muelle|resorte)
# pulsacion | Pulsación, periodo y frecuencia; pulsacion; frecuencia angular; relacion entre periodo y frecuencia; frecuencia; periodo | mas
$ \omega=\frac{2\pi}{T}=2\pi f,\qquad f=\frac1T
= omega=2*pi/T
- \omega = pulsación [rad/s] ; T = periodo [s]
~ movimiento armonico|oscila|muelle|resorte|\bonda (armonica|transversal|sonora|que |se )|(ecuacion|funcion|expresion) (matematica )?(de )?(la |una )?onda|pulsacion
# hooke | Ley de Hooke; fuerza de un muelle; fuerza elastica | energia-mas
$ F=-k\,x
= F=-k*x
- F = fuerza del muelle [N] ; k = constante elástica [N/m] ; x = lo que se estira o se encoge [m]
~ muelle|resorte|constante elastica|hooke
# periodo-muelle | Periodo de un muelle; periodo de una masa con un muelle; frecuencia de un muelle | energia-mas
$ T=2\pi\sqrt{\frac mk},\qquad k=m\,\omega^2
= T=2*pi*sqrt(m/k)
- T = periodo [s] ; m = masa [kg] ; k = constante elástica [N/m]
~ muelle|resorte|constante (elastica|recuperadora)
# pendulo | Periodo de un péndulo; pendulo simple; formula del pendulo | energia-mas
$ T=2\pi\sqrt{\frac Lg}
= T=2*pi*sqrt(L/g)
- T = periodo [s] ; L = longitud del hilo [m] ; g = gravedad [m/s²] 9.8
> Con oscilaciones pequeñas. No depende de la masa.
~ pendulo
# energia-mas | Energía del movimiento armónico; energia mecanica de un muelle; energia del mas | energia-mas
$ E_m=\frac12\,k\,A^2,\qquad E_p=\frac12\,k\,x^2,\qquad E_c=\frac12\,k\,(A^2-x^2)
= Em=k*A^2/2
- E_m = energía mecánica [J] ; k = constante elástica [N/m] ; A = amplitud [m]
~ (armonico|oscila|muelle|resorte)[^$]{0,300}energia|energia[^$]{0,200}(armonico|oscila|muelle|resorte|elastica)
# ep-elastica | Energía potencial elástica; energia de un muelle estirado; energia elastica de un muelle | energia-mas
$ E_p=\frac12\,k\,x^2
= Ep=k*x^2/2
- E_p = energía potencial elástica [J] ; k = constante elástica [N/m] ; x = lo que se estira o se encoge [m]
~ energia potencial elastica|energia elastica
## Ondas y sonido
# onda | Ecuación de una onda; ecuacion de una onda armonica; funcion de onda; expresion matematica de una onda | movimiento-ondulatorio
$ y(x,t)=A\,\sin(\omega t\mp kx+\varphi_0)
- A = amplitud [m] ; \omega = pulsación [rad/s] ; k = número de onda [rad/m] ; \varphi_0 = fase inicial [rad]
> Menos si va hacia las $x$ positivas; más si va hacia las negativas.
~ \bondas?\b[^$]{0,300}(ecuacion|expresion|funcion|propaga|cuerda|amplitud)|(ecuacion|expresion|funcion)[^.]{0,80}\bonda\b
# velocidad-onda | Velocidad de propagación de una onda; velocidad de una onda; relacion entre longitud de onda y frecuencia; longitud de onda | movimiento-ondulatorio
$ v=\lambda\,f=\frac\lambda T=\frac\omega k
= v=lambda*f
- v = velocidad de propagación [m/s] ; \lambda = longitud de onda [m] ; f = frecuencia [Hz]
~ velocidad de propagacion|longitud de onda[^.]{0,140}(frecuencia|velocidad|medio|agua|vidrio)|frecuencia[^.]{0,140}longitud de onda|\bondas?\b[^$]{0,200}frecuencia
# numero-onda | Número de onda | movimiento-ondulatorio
$ k=\frac{2\pi}{\lambda}
= k=2*pi/lambda
- k = número de onda [rad/m] ; \lambda = longitud de onda [m]
~ numero de onda|\bondas?\b[^$]{0,300}(ecuacion|expresion|funcion)
# velocidad-vibracion | Velocidad de vibración; velocidad transversal de un punto de la cuerda; velocidad maxima de vibracion | fase-onda
$ v_y=\frac{\partial y}{\partial t}=A\,\omega\,\cos(\omega t-kx+\varphi_0),\qquad v_{\text{máx}}=A\,\omega
= vmax=A*omega
- v_{max} = velocidad máxima de vibración [m/s] ; A = amplitud [m] ; \omega = pulsación [rad/s]
> No es la velocidad a la que viaja la onda: es la de cada punto al subir y bajar.
~ velocidad (maxima )?(de )?(vibracion|oscilacion|transversal)|velocidad[^.]{0,60}(punto|particula)[^.]{0,60}(cuerda|medio|onda)
# desfase | Diferencia de fase; desfase entre dos puntos de una onda | fase-onda
$ \Delta\varphi=\frac{2\pi\,\Delta x}{\lambda}=k\,\Delta x,\qquad \Delta\varphi=\omega\,\Delta t
= Deltavarphi=2*pi*Deltax/lambda
- \Delta\varphi = diferencia de fase [rad] ; \Delta x = distancia entre los puntos [m] ; \lambda = longitud de onda [m]
~ diferencia de fase|desfas|en fase|oposicion de fase
# intensidad | Intensidad de una onda esférica; intensidad sonora; intensidad del sonido; intensidad y distancia | sonido
$ I=\frac{P}{4\pi r^2},\qquad \frac{I_1}{I_2}=\frac{r_2^2}{r_1^2}
= I=P/(4*pi*r^2)
- I = intensidad [W/m²] ; P = potencia del foco [W] ; r = distancia al foco [m]
~ intensidad (sonora|del sonido|de la onda|acustica)|(sonido|sonora|altavoz|sirena|foco)[^$]{0,200}(potencia|distancia|intensidad|\bdb\b)
# decibelios | Nivel de intensidad sonora; decibelios; formula de los decibelios; sonoridad | sonido
$ \beta=10\,\log\frac{I}{I_0},\qquad I=I_0\cdot10^{\beta/10}
= beta=10*log(I/I0)
- \beta = nivel de intensidad sonora [dB] ; I = intensidad [W/m²] ; I_0 = umbral de audición [W/m²] 1e-12
> Los decibelios no se suman: se suman las intensidades y luego se pasa a decibelios.
~ decibel|\bdb\b|nivel de intensidad|sonoridad|nivel sonoro
# interferencia | Interferencia constructiva y destructiva; condicion de interferencia; interferencias | interferencias
$ |r_2-r_1|=n\,\lambda:\ \text{constructiva},\qquad |r_2-r_1|=(2n+1)\frac\lambda2:\ \text{destructiva}
~ interferenc|dos (focos|altavoces|fuentes)
# estacionaria | Onda estacionaria; ecuacion de una onda estacionaria; nodos y vientres | interferencias
$ y=2A\,\sin(kx)\,\cos(\omega t),\qquad \text{entre dos nodos: }\frac\lambda2
~ estacionari|nodos?\b|vientres?\b
# cuerda | Armónicos de una cuerda; frecuencias de una cuerda fija; tubo abierto; frecuencia fundamental | interferencias
$ \lambda_n=\frac{2L}{n},\qquad f_n=\frac{n\,v}{2L}
= f=n*v/(2*L)
- f = frecuencia del armónico [Hz] ; n = número de armónico 1 ; v = velocidad de la onda [m/s] ; L = longitud de la cuerda [m]
> Vale para una cuerda sujeta por los dos lados y para un tubo abierto por los dos.
~ (armonico fundamental|frecuencia fundamental|modo|armonicos)|cuerda[^.]{0,80}(fija|extremos|guitarra|sujeta)|tubo abierto
# tubo-cerrado | Tubo cerrado por un extremo; armonicos de un tubo cerrado | interferencias
$ \lambda_n=\frac{4L}{2n-1},\qquad f_n=\frac{(2n-1)\,v}{4L}
= f=(2*n-1)*v/(4*L)
- f = frecuencia del armónico [Hz] ; n = número de armónico 1 ; v = velocidad del sonido [m/s] 340 ; L = longitud del tubo [m]
~ tubo[^.]{0,60}(cerrado|un extremo)
# doppler | Efecto Doppler; formula del efecto doppler | interferencias
$ f'=f\,\frac{v\pm v_o}{v\mp v_f}
- f' = frecuencia que se oye [Hz] ; f = frecuencia que se emite [Hz] ; v = velocidad del sonido [m/s] ; v_o = velocidad de quien oye [m/s] ; v_f = velocidad del foco [m/s]
> Al acercarse, la frecuencia sube: arriba va + si se mueve quien oye; abajo va − si se mueve el foco. Al alejarse, al revés.
~ doppler|ambulancia|sirena
## Óptica
# indice | Índice de refracción; formula del indice de refraccion; velocidad de la luz en un medio | optica-fisica
$ n=\frac cv,\qquad \lambda=\frac{\lambda_0}{n}
= n=c/v
- n = índice de refracción ; c = velocidad de la luz en el vacío [m/s] 3e8 ; v = velocidad de la luz en el medio [m/s]
> Al cambiar de medio la frecuencia no cambia; cambian la velocidad y la longitud de onda.
~ indices? de refraccion|velocidad de la luz en (el |un |dicho )?(medio|vidrio|agua|material|cristal|interior)
# snell | Ley de Snell; ley de la refraccion; refraccion de la luz | optica-fisica
$ n_1\,\sin\theta_1=n_2\,\sin\theta_2
= n1*sin(theta1)=n2*sin(theta2)
- n_1 = índice del primer medio ; \theta_1 = ángulo de incidencia [°] ; n_2 = índice del segundo medio ; \theta_2 = ángulo de refracción [°]
> Los ángulos se miden desde la perpendicular a la superficie, no desde la superficie.
~ refraccion|refract|snell|incide[^.]{0,120}(agua|vidrio|aire|cristal|diamante)
# limite | Ángulo límite; angulo critico; reflexion total | reflexion-total
$ \sin\theta_L=\frac{n_2}{n_1}\qquad(n_1\gt n_2)
= sin(thetaL)=n2/n1
- \theta_L = ángulo límite [°] ; n_2 = índice del medio de fuera ; n_1 = índice del medio de dentro
~ angulo (limite|critico)|reflexion total|fibra optica
# prisma | Prisma óptico; angulo de desviacion de un prisma; formulas del prisma | reflexion-total
$ A=\theta_2+\theta_3,\qquad \delta=\theta_1+\theta_4-A
- A = ángulo del prisma ; \theta_2,\,\theta_3 = ángulos de dentro ; \theta_1,\,\theta_4 = ángulos de entrada y de salida ; \delta = desviación total
~ prisma
# lamina | Desplazamiento lateral en una lámina; lamina de caras planas y paralelas | reflexion-total
$ d=e\,\frac{\sin(\theta_1-\theta_2)}{\cos\theta_2}
= d=e*sin(theta1-theta2)/cos(theta2)
- d = lo que se desplaza el rayo [m] ; e = grosor de la lámina [m] ; \theta_1 = ángulo de incidencia [°] ; \theta_2 = ángulo de refracción [°]
~ lamina|caras (planas|paralelas)|desplazamiento lateral
# lentes | Ecuación de las lentes delgadas; formula de las lentes; ecuacion fundamental de las lentes | optica-geometrica
$ \frac{1}{s'}-\frac1s=\frac{1}{f'}
= 1/s'-1/s=1/f'
- s' = distancia de la imagen a la lente [m] ; s = distancia del objeto a la lente, negativa [m] ; f' = distancia focal imagen [m]
> Convergente, $f'$ positiva; divergente, negativa. Si $s'$ sale positiva, la imagen es real.
~ \blentes?\b|convergente|divergente|\blupa\b
# aumento-lente | Aumento lateral de una lente; aumento lateral; tamaño de la imagen | optica-geometrica
$ A_L=\frac{y'}{y}=\frac{s'}{s}
= y'/y=s'/s
- y' = tamaño de la imagen [m] ; y = tamaño del objeto [m] ; s' = distancia de la imagen [m] ; s = distancia del objeto [m]
> Negativo: imagen invertida. Mayor que 1 en valor absoluto: más grande que el objeto.
~ (\blentes?\b|convergente|divergente|lupa|espejo|pantalla)[^$]{0,300}(tamano|aument|altura|imagen)
# potencia-lente | Potencia de una lente; dioptrias | optica-geometrica
$ P=\frac{1}{f'}
= P=1/f'
- P = potencia [D] ; f' = distancia focal [m]
> Con la distancia en metros. Dos lentes pegadas suman sus potencias.
~ dioptria|potencia[^.]{0,40}lente|lente[^.]{0,80}potencia
# constructor | Ecuación del constructor de lentes; fabricante de lentes | optica-geometrica
$ \frac{1}{f'}=(n-1)\left(\frac1{R_1}-\frac1{R_2}\right)
= 1/f'=(n-1)*(1/R1-1/R2)
- f' = distancia focal [m] ; n = índice del material ; R_1 = radio de la primera cara, con signo [m] ; R_2 = radio de la segunda, con signo [m]
~ radios? de curvatura|biconvexa|planoconvexa|plano-convexa|biconcava
# dioptrio-plano | Dioptrio plano; profundidad aparente | optica-geometrica
$ \frac{n_2}{s'}=\frac{n_1}{s}
= n2/s'=n1/s
- n_2 = índice del medio donde está quien mira 1 ; s' = profundidad aparente [m] ; n_1 = índice del medio donde está el objeto ; s = profundidad real [m]
~ profundidad|piscina|dioptrio|\bpez\b
# espejos | Ecuación de los espejos; formula de los espejos esfericos; espejo concavo y convexo | ojo-espejos
$ \frac{1}{s'}+\frac1s=\frac1f=\frac2R
= 1/s'+1/s=1/f
- s' = distancia de la imagen al espejo [m] ; s = distancia del objeto al espejo, negativa [m] ; f = distancia focal, la mitad del radio [m]
> Cóncavo, $f$ negativa; convexo, positiva. El aumento es $A_L=-s'/s$.
~ espejo
## Física del siglo XX
# planck | Energía de un fotón; ecuacion de planck; energia de la luz | fisica-moderna
$ E=h\,f=\frac{h\,c}{\lambda}
= E=h*c/lambda
- E = energía del fotón [J] ; h = constante de Planck [J·s] 6.63e-34 ; c = velocidad de la luz [m/s] 3e8 ; \lambda = longitud de onda [m]
~ foton|fotoelectric|planck|radiacion[^.]{0,80}(longitud de onda|frecuencia)|laser
# numero-fotones | Número de fotones; fotones por segundo; potencia de un laser | fisica-moderna
$ N=\frac{P\,t}{h\,f}
= N=P*t/(h*f)
- N = número de fotones ; P = potencia [W] ; t = tiempo [s] 1 ; h = constante de Planck [J·s] 6.63e-34 ; f = frecuencia [Hz]
~ (numero de|cuantos) fotones|fotones (por|emitidos|que)|laser
# fotoelectrico | Efecto fotoeléctrico; ecuacion de einstein; ecuacion del efecto fotoelectrico; energia cinetica maxima de los electrones | fisica-moderna
$ h\,f=W_0+E_{c,\text{máx}}
= h*f=W0+Ec
- h = constante de Planck [J·s] 6.63e-34 ; f = frecuencia de la luz [Hz] ; W_0 = trabajo de extracción [J] ; E_c = energía cinética máxima [J]
~ fotoelectr|trabajo de extraccion|frecuencia umbral|fotoelectron
# umbral | Frecuencia umbral; trabajo de extraccion; longitud de onda umbral | fisica-moderna
$ W_0=h\,f_0=\frac{h\,c}{\lambda_0}
= W0=h*f0
- W_0 = trabajo de extracción [J] ; h = constante de Planck [J·s] 6.63e-34 ; f_0 = frecuencia umbral [Hz]
~ fotoelectr|trabajo de extraccion|(frecuencia|longitud de onda) umbral
# frenado | Potencial de frenado | fisica-moderna
$ E_{c,\text{máx}}=e\,V_f
= Ec=e*Vf
- E_c = energía cinética máxima [J] ; e = carga del electrón [C] 1.6e-19 ; V_f = potencial de frenado [V]
~ potencial de (frenado|detencion|corte)
# broglie | Longitud de onda de De Broglie; hipotesis de de broglie; de broglie; longitud de onda asociada | dualidad
$ \lambda=\frac hp=\frac{h}{m\,v}
= lambda=h/(m*v)
- \lambda = longitud de onda asociada [m] ; h = constante de Planck [J·s] 6.63e-34 ; m = masa [kg] ; v = velocidad [m/s]
~ broglie|longitud de onda asociada|dualidad
# broglie-potencial | Longitud de onda de un electrón acelerado; de broglie con diferencia de potencial | dualidad
$ \lambda=\frac{h}{\sqrt{2\,m\,q\,\Delta V}}
= lambda=h/sqrt(2*m*q*DeltaV)
- \lambda = longitud de onda asociada [m] ; h = constante de Planck [J·s] 6.63e-34 ; m = masa [kg] 9.11e-31 ; q = carga, sin signo [C] 1.6e-19 ; \Delta V = diferencia de potencial [V]
~ (broglie|longitud de onda asociada)[^$]{0,200}potencial|potencial[^$]{0,200}(broglie|longitud de onda asociada)
# heisenberg | Principio de incertidumbre; principio de indeterminacion de heisenberg; heisenberg | dualidad
$ \Delta x\cdot\Delta p\geq\frac{h}{4\pi}
= Deltax*Deltap=h/(4*pi)
- \Delta x = duda en la posición [m] ; \Delta p = duda en el momento lineal [kg·m/s] ; h = constante de Planck [J·s] 6.63e-34
~ heisenberg|incertidumbre|indeterminacion
# wien | Ley de Wien; ley del desplazamiento de wien | fisica-moderna
$ \lambda_{\text{máx}}\,T=2{,}898\cdot10^{-3}\ \text{m}\cdot\text{K}
= lambdamax*T=2.898e-3
- \lambda_{max} = longitud de onda del máximo [m] ; T = temperatura [K]
~ \bwien\b|cuerpo negro|temperatura[^.]{0,60}estrella
# stefan | Ley de Stefan-Boltzmann; radiacion del cuerpo negro | fisica-moderna
$ P=\sigma\,S\,T^4
= P=sigma*S*T^4
- P = potencia emitida [W] ; \sigma = constante de Stefan [W/(m²·K⁴)] 5.67e-8 ; S = superficie [m²] ; T = temperatura [K]
~ stefan|cuerpo negro
# lorentz-gamma | Factor de Lorentz; gamma; factor relativista | relatividad
$ \gamma=\frac{1}{\sqrt{1-\frac{v^2}{c^2}}}
= gamma=1/sqrt(1-v^2/c^2)
- \gamma = factor de Lorentz ; v = velocidad [m/s] ; c = velocidad de la luz [m/s] 3e8
~ relativi|dilatacion (del|de los) tiempos?|contraccion de|\b0[,.]\d+ ?c\b
# dilatacion | Dilatación del tiempo; dilatacion temporal; paradoja de los gemelos | relatividad
$ \Delta t=\gamma\,\Delta t_0
= Deltat=Deltat0/sqrt(1-v^2/c^2)
- \Delta t = tiempo medido desde fuera [s] ; \Delta t_0 = tiempo propio, del que viaja [s] ; v = velocidad [m/s] ; c = velocidad de la luz [m/s] 3e8
~ dilatacion|(nave|astronauta|gemelo|muon|viaj)[^$]{0,200}(tiempo|anos|reloj|dura|vida)|\b0[,.]\d+ ?c\b
# contraccion | Contracción de longitudes; contraccion de lorentz; longitud relativista | masa-energia
$ L=\frac{L_0}{\gamma}
= L=L0*sqrt(1-v^2/c^2)
- L = longitud medida desde fuera [m] ; L_0 = longitud propia [m] ; v = velocidad [m/s] ; c = velocidad de la luz [m/s] 3e8
~ contraccion|longitud propia|(nave|varilla|regla|barra)[^$]{0,160}(longitud|mide)
# energia-reposo | Equivalencia entre masa y energía; e=mc2; energia en reposo; masa y energia | masa-energia
$ E_0=m\,c^2
= E0=m*c^2
- E_0 = energía en reposo [J] ; m = masa [kg] ; c = velocidad de la luz [m/s] 3e8
~ energia (en|de|del) reposo|aniquil|equivalencia (entre )?(la )?masa|convier[^.]{0,40}masa[^.]{0,40}energia
# energia-relativista | Energía relativista; energia cinetica relativista; energia total relativista | masa-energia
$ E=\gamma\,m\,c^2,\qquad E_c=(\gamma-1)\,m\,c^2,\qquad p=\gamma\,m\,v
= Ec=(1/sqrt(1-v^2/c^2)-1)*m*c^2
- E_c = energía cinética [J] ; v = velocidad [m/s] ; c = velocidad de la luz [m/s] 3e8 ; m = masa en reposo [kg]
~ energia (cinetica |total )?relativista|(energia|masa)[^$]{0,120}velocidad de la luz|\b0[,.]\d+ ?c\b
# defecto | Defecto de masa | fisica-nuclear
$ \Delta m=Z\,m_p+(A-Z)\,m_n-M_{\text{núcleo}}
= Deltam=Z*mp+(A-Z)*mn-M
- \Delta m = defecto de masa [u] ; Z = número de protones ; m_p = masa del protón [u] 1.00728 ; A = número másico ; m_n = masa del neutrón [u] 1.00867 ; M = masa del núcleo [u]
~ defecto de masa|energia de enlace|estabilidad
# enlace-nuclear | Energía de enlace nuclear; energia de enlace por nucleon; energia de enlace | fisica-nuclear
$ E_e=\Delta m\,c^2,\qquad \text{por nucleón: }\frac{E_e}{A}
> En la práctica, 1 u equivale a 931,5 MeV. Más energía por nucleón, núcleo más estable.
~ energia de enlace|estabilidad|por nucleon
# energia-reaccion | Energía de una reacción nuclear; energia de fision; energia de fusion; energia liberada en una reaccion nuclear | desintegracion
$ E=(m_{\text{antes}}-m_{\text{después}})\,c^2
> Si sale positiva, la reacción suelta energía.
~ (reaccion|fision|fusion)[^$]{0,200}(energia|nuclear)|energia (liberada|desprendida)
# decaimiento | Ley de desintegración radiactiva; desintegracion radiactiva; ley de la radiactividad; nucleos que quedan | desintegracion
$ N=N_0\,e^{-\lambda t}
= N=N0*exp(-lambda*t)
- N = núcleos que quedan ; N_0 = núcleos del principio ; \lambda = constante de desintegración [1/s] ; t = tiempo [s]
> Vale igual para la masa y para la actividad. $\lambda$ y $t$ tienen que ir en la misma unidad de tiempo.
~ radi[oa]activ|desintegr|semivida|semidesintegracion|isotopo|carbono-?14|datacion
# semivida | Periodo de semidesintegración; semivida; constante de desintegracion; vida media | desintegracion
$ T_{1/2}=\frac{\ln2}{\lambda},\qquad \tau=\frac1\lambda
= T=ln(2)/lambda
- T = periodo de semidesintegración, en la unidad de tiempo que uses ; \lambda = constante de desintegración, en su inversa
> La vida media, $\tau$, no es lo mismo que el periodo de semidesintegración.
~ semivida|semidesintegracion|vida media|constante (de desintegracion|radiactiva)|radi[oa]activ
# actividad | Actividad radiactiva; becquerel; actividad de una muestra | desintegracion
$ A=\lambda\,N,\qquad A=A_0\,e^{-\lambda t}
= A=lambda*N
- A = actividad [Bq] ; \lambda = constante de desintegración [1/s] ; N = número de núcleos
~ \bactividad\b|becquerel|\bbq\b|curio
# nucleos-masa | Número de núcleos de una muestra; cuantos nucleos hay en una masa; numero de avogadro | desintegracion
$ N=\frac mM\,N_A
= N=m/M*NA
- N = número de núcleos ; m = masa de la muestra [g] ; M = masa molar [g/mol] ; N_A = número de Avogadro [1/mol] 6.022e23
~ (muestra|gramos|\bg\b|\bmg\b)[^$]{0,200}(radi[oa]activ|desintegr|nucleos|actividad)|avogadro
# soddy | Leyes de Soddy y Fajans; desintegracion alfa y beta; emision alfa; emision beta | fisica-nuclear
$ \alpha:\ {}^{A}_{Z}X\to{}^{A-4}_{Z-2}Y+{}^{4}_{2}\text{He}
$ \beta^-:\ {}^{A}_{Z}X\to{}^{A}_{Z+1}Y+{}^{\,\,0}_{-1}e+\bar\nu_e
$ \gamma:\ {}^{A}_{Z}X^*\to{}^{A}_{Z}X+\gamma
~ particulas? (alfa|beta|gamma)|nucle[^.]{0,80}emi(te|sion|tir)|radiacion gamma|\b(desintegracion|emision) (alfa|beta)|serie radiactiva
# radio-nuclear | Radio de un núcleo; radio nuclear | fisica-nuclear
$ R=R_0\,A^{1/3}
= R=R0*A^(1/3)
- R = radio del núcleo [m] ; R_0 = constante [m] 1.2e-15 ; A = número másico
~ radio (del nucleo|nuclear)
## Mecánica que se da por sabida
# newton | Segunda ley de Newton; ley fundamental de la dinamica; fuerza igual a masa por aceleracion | campo-gravitatorio
$ F=m\,a
= F=m*a
- F = fuerza total [N] ; m = masa [kg] ; a = aceleración [m/s²]
# centripeta | Fuerza centrípeta; aceleracion centripeta; aceleracion normal | orbitas
$ F_c=\frac{m\,v^2}{r},\qquad a_c=\frac{v^2}{r}=\omega^2r
= F=m*v^2/r
- F = fuerza centrípeta [N] ; m = masa [kg] ; v = velocidad [m/s] ; r = radio de giro [m]
~ centripeta|movimiento circular
# cinetica | Energía cinética; formula de la energia cinetica | potencial-gravitatorio
$ E_c=\frac12\,m\,v^2
= Ec=m*v^2/2
- E_c = energía cinética [J] ; m = masa [kg] ; v = velocidad [m/s]
~ energia cinetica
# trabajo-energia | Teorema de las fuerzas vivas; teorema de la energia cinetica; trabajo y energia cinetica | potencial-gravitatorio
$ W_{\text{total}}=\Delta E_c=\frac12mv_2^2-\frac12mv_1^2
# mrua | Movimiento con aceleración constante; formulas del mrua; mrua; movimiento rectilineo uniformemente acelerado; caida libre | campo-electrico
$ v=v_0+a\,t,\qquad x=x_0+v_0t+\frac12at^2,\qquad v^2=v_0^2+2a\,\Delta x
= v=v0+a*t
- v = velocidad final [m/s] ; v_0 = velocidad inicial [m/s] ; a = aceleración [m/s²] ; t = tiempo [s]
~ aceleracion constante|campo electrico (uniforme|constante)[^$]{0,200}(velocidad|recorr|distancia|tiempo)|movimiento uniformemente
# espacio-mrua | Espacio recorrido con aceleración; espacio en el mrua; distancia recorrida con aceleracion constante | campo-electrico
$ x=v_0\,t+\frac12\,a\,t^2
= x=v0*t+a*t^2/2
- x = distancia recorrida [m] ; v_0 = velocidad inicial [m/s] 0 ; t = tiempo [s] ; a = aceleración [m/s²]
# mru | Movimiento uniforme; velocidad media; formula de la velocidad; velocidad igual a espacio entre tiempo | campo-gravitatorio
$ v=\frac{x}{t}
= v=x/t
- v = velocidad [m/s] ; x = distancia [m] ; t = tiempo [s]
`);
