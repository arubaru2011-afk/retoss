// Formato: categoría|dificultad(1-4)|marcas|nombre|instrucciones
// marcas: c=construcción z=sin construcción b=Battle Royale r=Recarga t=equipo s=solo
// {W}=arma {O}=objeto {P}=lugar {N}=jugadores. Categorías: 0 Combate 1 Armas 2 Supervivencia 3 Movimiento 4 Construcción 5 Lugares 6 Botín 7 Equipo 8 Absurdos 9 Extremos
const RETOS=`
0|1||Primera sangre|Consigue 1 eliminación en la partida.
0|2||Triplete|Consigue 3 eliminaciones en una sola partida.
0|3||Máquina de guerra|Consigue 6 eliminaciones en una sola partida.
0|2||Saludo cercano|Elimina a un rival que esté a pocos pasos de ti.
0|3||Desde la otra punta|Derriba o elimina a un rival muy lejano, al menos a unos 50 metros.
0|2||Cazador de alturas|Elimina a un rival que esté más alto que tú.
0|3||Sin un rasguño|Gana un combate sin perder vida ni escudo.
0|3||Dos en un minuto|Consigue 2 eliminaciones con menos de 60 segundos de diferencia.
0|2||Visita de cortesía|Elimina a un rival después de acercarte sin disparar ni un tiro antes.
0|4||Puños antes que balas|Consigue una eliminación antes de recoger ningún arma de fuego.
0|3||Tercero en discordia|Entra en una pelea entre rivales y elimina a alguien de cada bando.
1|2||Especialista|Consigue 1 eliminación con: {W}.
1|3||Fiel a tu arma|Consigue 3 eliminaciones con: {W}.
1|2||Daño con firma|Consigue tu primera eliminación usando solo {W} en ese combate.
1|3||Pareja fija|Lleva como única arma de fuego {W} desde que la encuentres hasta el final, con al menos 1 eliminación.
1|2||Cambio de ritmo|Consigue eliminaciones con 2 armas diferentes.
1|3||Arsenal variado|Consigue eliminaciones con 3 armas diferentes.
1|2||Manitas|Usa {O} en mitad de un combate y sobrevive.
1|3||Truco final|Usa {O} y consigue una eliminación justo después.
1|2||Coleccionista de juguetes|Usa {O} y queda entre los 10 mejores jugadores o los 5 mejores equipos.
2|1||Aguanta el tipo|Sigue con vida cuando se cierre el segundo círculo.
2|2||Recta final|Llega al Top 10 (Solo) o Top 5 (equipos).
2|3||Podio|Llega al Top 3.
2|4||Victoria|Gana la partida.
2|3||Al raso|Llega a la mitad de la partida sin entrar en ningún edificio.
2|2||Piel dura|Llega al quinto círculo sin usar curas de escudo grandes.
2|3|s|Fantasma|Llega al Top 5 sin haber disparado a ningún jugador.
2|2||Borde de tormenta|Mantente a la vista del muro de la tormenta durante 2 cierres seguidos.
2|3|r|Sin reaparecer|Termina la partida sin ser eliminado ni una sola vez.
3|1||Senderismo|Visita 2 zonas distintas del mapa antes del segundo círculo.
3|2||Peatón|Llega al segundo tercio de la partida sin subir a vehículos.
3|2||Vuelo largo|Salta del bus y aterriza lo más lejos posible de su ruta.
3|3||Nada de pausas|No te quedes quieto más de 3 segundos hasta el Top 10 o Top 5 de equipos.
3|2||Siempre agachado|Muévete agachado durante todo un círculo completo.
3|3|b|Espíritu araña|Consigue una eliminación mientras usas los Wall Walkers.
3|2|r|Ardilla voladora|Usa el Wingsuit para entrar en un combate y sobrevive.
3|1||Saltimbanqui|Usa un Crash Pad Jr. para subir o escapar de un combate.
4|1|c|Refugio exprés|Construye una caja completa de 4 paredes y techo en combate.
4|2|c|Rascacielos|Sube con rampas más alto que cualquier edificio cercano y baja ileso.
4|3|c|Editor letal|Edita una pared y elimina a un rival a través del hueco.
4|2|c|Puente al círculo|Entra en la zona segura cruzando por una estructura construida por ti.
4|3|c|Caja trampa|Encierra a un rival en tus construcciones y elimínalo.
4|3|c|Arquitecto austero|Gana un combate construyendo únicamente con madera.
4|2|c|Ventana con vistas|Edita una ventana y observa por ella a un rival antes de atacarlo.
4|2|c|Solo ladrillo|No uses madera para construir durante toda la partida.
5|1||Turista de {P}|Aterriza en {P} y sobrevive 2 minutos.
5|2||Dueño de {P}|Aterriza en {P} y consigue una eliminación antes de marcharte.
5|2||Postal desde lejos|Termina en el Top 10 o Top 5 de equipos habiendo aterrizado en {P}.
5|3||Triángulo viajero|Pisa {P}, después otras 2 zonas con nombre, y llega al Top 5.
5|1||Explorador|Visita {P} en algún momento de la partida y abre 1 cofre allí.
6|1||Cazacofres|Abre 5 cofres en una partida.
6|2||Mochila de lujo|Llena tu inventario con 5 objetos de rareza azul o superior.
6|1||Farmacia ambulante|Lleva a la vez 2 tipos diferentes de curación.
6|3||Todo morado|Consigue que todas tus armas sean épicas o mejores.
6|3||Herencia|Usa solamente armas que hayas recogido de jugadores eliminados, a partir de tu primera eliminación.
6|3|b|Vecino de {P}|Equípate solo con botín de {P} y llega al Top 10 o Top 5 de equipos.
6|2||Sin cofres|No abras ningún cofre y sobrevive hasta el cuarto círculo.
7|2|t|Todos puntúan|Los {N} integrantes deben conseguir al menos 1 eliminación.
7|3|t|Armas distintas|Cada integrante consigue una eliminación con un tipo de arma diferente.
7|1|t|Duelo de velocidad|Competición: gana quien consiga la primera eliminación del equipo.
7|2|t|MVP|Competición: gana quien acabe con más eliminaciones. Se cumple si el equipo suma al menos 4.
7|3|t|Nadie se queda atrás|Terminad en el Top 3 con los {N} integrantes vivos.
7|2|t|Paquidermos|Todo el equipo aterriza junto en {P} y sobrevive allí 2 minutos.
7|2|t|Médico de campaña|Reanima o recupera a un compañero y ganad ese combate.
7|3|t|Fuego coordinado|Conseguid 3 eliminaciones en las que al menos 2 integrantes hayan hecho daño.
7|2|t|El silencioso|Un integrante no puede hablar en toda la partida y aun así llegáis al Top 5.
7|3|t|Guardaespaldas|Elegid un VIP que no puede disparar: debe llegar vivo al Top 3.
7|2|t|Reparto justo|Ningún integrante puede llevar la misma arma que otro al llegar a la mitad de la partida.
8|1||Baile de la victoria|Haz un gesto tras una eliminación y sigue con vida.
8|1||Guía turístico|Narra la partida como un documental de naturaleza hasta el tercer círculo.
8|2||Alérgico al gris|No recojas ningún objeto de rareza común.
8|2||Coche escoba|Entra en el círculo siempre el último y sobrevive 3 cierres.
8|3||Pacto con el pico|Tu primera pelea debe empezar con un golpe de pico.
8|1||Pescador paciente|Consigue algún objeto de un barril de cañas o pesca antes de tu primer combate.
8|2||Huella de ladrón|Lleva solo armas cambiadas: nunca conserves tu primera arma de cada tipo.
8|1|t|Conga|Desplazaos en fila india entre dos zonas sin romper la formación.
9|4||Partida perfecta|Gana con 8 o más eliminaciones.
9|4||Monoarma|Gana consiguiendo todas tus eliminaciones con {W}.
9|4||Sin curas|Gana sin usar ningún objeto de curación ni escudo.
9|4||Modo ermitaño|Gana sin entrar en ningún edificio.
9|4|t|Pleno|Ganad la partida con al menos 2 eliminaciones por integrante.
9|4||Nómada|Gana sin abrir cofres.
`.trim().split('\n').map((l,i)=>{const[c,d,f,n,t]=l.split('|');return{id:'r'+i,c:+c,d:+d,f,n,t}});
// Objetivos y restricciones para generar retos combinados (grupos distintos = compatibles)
const OBJ=`2|1|Sobrevivir|sigue vivo hasta el tercer círculo
2|2|Resistir|llega al Top 10 (Solo) o Top 5 (equipos)
2|3|Coronar|gana la partida
0|2|Cazar|consigue 2 eliminaciones
0|3|Arrasar|consigue 5 eliminaciones`.split('\n').map(l=>{const[c,d,n,t]=l.split('|');return{c:+c,d:+d,n,t}});
const RES=`veh|3||sin usar vehículos
casa|2||sin usar curaciones dentro de edificios
cura|9||sin usar vendas ni pociones pequeñas
arma|1||usando solo escopetas
arma|1||usando solo subfusiles y pistolas
arma|1||sin usar escopetas
arma|1||usando como arma principal: {W}
rar|6||sin llevar armas legendarias o míticas
cofre|6||sin abrir cofres
zona|5||empezando la partida en {P}
gesto|8||haciendo un gesto después de cada eliminación
agua|3||sin usar Crash Pads ni objetos de movilidad
obra|4|c|construyendo solo con piedra
obra|4|c|sin construir ningún techo
eq|7|t|sin alejaros de vuestros compañeros`.split('\n').map(l=>{const[g,c,f,t]=l.split('|');return{g,c:c==='9'?2:+c,f,t}});
