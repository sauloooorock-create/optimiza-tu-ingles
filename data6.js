/* Parte 6: Ampliación v2 — 5 unidades nuevas (índices 55-59), 5 historias, 4 diálogos,
   2 metas nuevas (Oficina/Industria y Auto/Camino), 2 lecciones de sonidos (letras mudas y -ed),
   frases reales, 12 verbos irregulares extra y guía fonética para todas las palabras nuevas. */

UNITS = UNITS.concat([
{t:"Preposiciones tramposas: for, to, by, until, during", lv:"A2", st:2,
 g:"Dejar de traducir preposiciones palabra por palabra del español.",
 x:[
  ["For y to: los dos se traducen «para»", "En español decimos «para» casi para todo. En inglés se divide: usa to antes de un verbo (para hacer algo) y for antes de una cosa o persona.",
   [["I came to work.","Vine a trabajar. (to + verbo)"],["This gift is for you.","Este regalo es para ti. (for + persona)"],["Thanks for your help.","Gracias por tu ayuda. (for + cosa)"],["It is used for cutting.","Sirve para cortar. (for + -ing = función)"]]],
  ["By y until: fecha límite o duración", "Until significa hasta que algo se acaba (continuo). By significa a más tardar antes de esa hora o fecha (fecha límite).",
   [["I will work until five.","Voy a trabajar hasta las cinco. (de corrido)"],["Finish the report by five.","Termina el reporte a más tardar a las cinco."],["Stay here until I come back.","Quédate aquí hasta que regrese."],["I need an answer by Friday.","Necesito una respuesta a más tardar el viernes."]]],
  ["During y for: cuándo pasó o cuánto duró", "During va seguido de un evento o periodo con nombre (during the meeting, during winter). For va seguido de una cantidad de tiempo (for two hours, for three days). Nunca digas «during two hours»."]
 ],
 tip:"Nunca juntes for y to antes de un verbo. «I came for to work» está mal; lo correcto es I came to work.",
 v:[["until","an-TÍL","hasta"],["by Friday","bai FRÁI-dei","a más tardar el viernes"],["during","DÚ-rin","durante (evento)"],["for","for","durante (cantidad); para"],["to","tu","a, para (+ verbo)"],["report","ri-PÓRT","reporte"],["deadline","DÉD-lain","fecha límite"],["meeting","MÍ-tin","junta"]],
 s:[
  ["I came here to learn English.","ái kéim jir tu lern ÍN-glish","Vine aquí para aprender inglés."],
  ["This coffee is for you.","dis KÓ-fi is for iu","Este café es para ti."],
  ["I have to finish this by Friday.","ái JÁF-tu FÍ-nish dis bai FRÁI-dei","Tengo que terminar esto a más tardar el viernes."],
  ["She worked until eight last night.","shi uérkt an-TÍL éit last náit","Ella trabajó hasta las ocho anoche."],
  ["Please don't talk during the movie.","plíis dóunt tok DÚ-rin de MÚ-vi","Por favor no hables durante la película."],
  ["I waited for two hours.","ái UÉI-tid for tu áurs","Esperé durante dos horas."],
  ["Thanks for helping me.","zenks for JÉL-pin mi","Gracias por ayudarme."],
  ["I need the report by noon.","ái nid de ri-PÓRT bai nun","Necesito el reporte a más tardar al mediodía."]
 ],
 q:[
  ["I study English ___ get a better job.",["to","for","for to","by"],"Antes de un verbo para expresar propósito: to."],
  ["This message is ___ my boss.",["for","to for","during","until"],"Antes de una persona: for."],
  ["I need the report ___ Friday. (a más tardar)",["by","until","during","for"],"Fecha límite (a más tardar): by."],
  ["Wait here ___ I come back.",["until","by","during","for"],"Acción continua hasta que algo pase: until."],
  ["He fell asleep ___ the meeting.",["during","for","by","until"],"Con un evento con nombre: during."],
  ["We stayed there ___ three days.",["for","during","by","to"],"Con una cantidad de tiempo: for."],
  ["Thank you ___ your time.",["for","to","by","during"],"Agradecer por algo: thank you for."],
  ["¿Cuál es correcta?",["I went to the store to buy milk.","I went to the store for buy milk.","I went to the store for to buy milk.","I went to the store by buy milk."],"Propósito con verbo: to buy."]
 ]},

{t:"Phrasal verbs parte 2: trabajo y vida diaria", lv:"B1", st:3,
 g:"Dominar los verbos compuestos más usados en oficina, tienda y calle.",
 x:[
  ["Organizar y resolver", "En el trabajo los nativos casi nunca usan palabras latinas largas como «cancel» o «complete»; prefieren phrasal verbs.",
   [["set up","configurar, armar, programar"],["fill out","llenar (un formulario)"],["deal with","lidiar con, atender un problema"],["work out","resolver; hacer ejercicio"],["call off","cancelar"]]],
  ["Ponerse al día y sacar temas", "Otros cinco indispensables en conversaciones diarias:",
   [["catch up","ponerse al corriente"],["bring up","sacar un tema en una plática"],["check out","revisar, echar un vistazo; salir del hotel"],["put off","posponer"],["keep up","mantener el ritmo"]]],
  ["Truco para recordarlos", "Agrúpalos por situación, no por verbo. Cuando llenes un papel piensa en fill out; cuando armes una junta piensa en set up; cuando pospongas algo piensa en put off."]
 ],
 tip:"Fill out es llenar un formulario completo. «Fill a form» suena incompleto; lo natural es fill out a form.",
 v:[["set up","set ap","configurar, programar"],["fill out","fil áut","llenar (formulario)"],["deal with","dil uíz","lidiar con, atender"],["work out","uérk áut","hacer ejercicio; salir bien"],["call off","kol of","cancelar"],["catch up","kach ap","ponerse al corriente"],["put off","put of","posponer"],["check out","chek áut","revisar; salir del hotel"]],
 s:[
  ["Please fill out this form.","plíis fil áut dis form","Por favor llene este formulario."],
  ["Can you set up the meeting?","kan iu set ap de MÍ-tin","¿Puedes programar la junta?"],
  ["I deal with customers every day.","ái dil uíz KÁS-to-mers ÉV-ri déi","Atiendo clientes todos los días."],
  ["They called off the event.","déi kold of di i-VÉNT","Cancelaron el evento."],
  ["Don't put off your homework.","dóunt put of iur JÓUM-uerk","No pospongas tu tarea."],
  ["I work out three times a week.","ái uérk áut zri táims a uík","Hago ejercicio tres veces por semana."],
  ["Let's catch up soon!","lets kach ap sun","¡Pongámonos al corriente pronto!"],
  ["Check out this new app.","chek áut dis niú ap","Échale un vistazo a esta app nueva."]
 ],
 q:[
  ["Please ___ this application form.",["fill out","fill on","set off","put out"],"Llenar un formulario: fill out."],
  ["We had to ___ the meeting because of the rain. (cancelar)",["call off","call up","set up","catch up"],"Cancelar: call off."],
  ["Don't ___ until tomorrow what you can do today. (posponer)",["put off","put on","work out","check out"],"Posponer: put off."],
  ["My job is to ___ difficult customers.",["deal with","deal for","set up","call off"],"Lidiar con / atender: deal with."],
  ["I ___ at the gym every morning.",["work out","work up","fill out","put off"],"Hacer ejercicio: work out."],
  ["Can you help me ___ the printer? (configurar)",["set up","catch up","call off","put off"],"Configurar o instalar: set up."],
  ["«Let's catch up» significa…",["Pongámonos al corriente","Apúrate","Cancela eso","Llena esto"],"Catch up: ponerse al día."],
  ["She ___ a good point in the meeting. (sacó a relucir)",["brought up","called off","filled out","put off"],"Sacar un tema: bring up (pasado: brought up)."]
 ]},

{t:"Tecnología, internet y videollamadas", lv:"B1", st:3,
 g:"Desenvolverte en juntas en línea, computadoras y celulares.",
 x:[
  ["En una videollamada", "Frases que vas a oír en Zoom, Meet o Teams todos los días:",
   [["You're on mute.","Tienes el micrófono apagado."],["Can you hear me?","¿Me escuchan?"],["Can you see my screen?","¿Pueden ver mi pantalla?"],["Your audio is cutting out.","Tu audio se está cortando."],["My screen froze.","Se congeló mi pantalla."]]],
  ["Acciones en computadora y celular", "Verbos técnicos muy comunes:",
   [["log in / log out","iniciar / cerrar sesión"],["download / upload","descargar / subir"],["click on","hacer clic en"],["back up","respaldar"],["restart","reiniciar"],["update","actualizar"]]],
  ["Archivos y contraseñas", "Attachment es archivo adjunto. Link es enlace. Password es contraseña. Wi-Fi se pronuncia «UÁI-fai». Si algo falla: Have you tried restarting it? (¿ya intentaste reiniciarlo?)."]
 ],
 tip:"Para una página o enlace se dice click on the link. Y para archivos de correo: attach a file.",
 v:[["screen","skrin","pantalla"],["mute","miut","silencio, mudo"],["link","link","enlace"],["password","PÁS-uerd","contraseña"],["download","DÁUN-loud","descargar"],["restart","ri-STÁRT","reiniciar"],["update","AP-deit","actualizar"],["connection","ko-NÉK-shon","conexión"]],
 s:[
  ["Sorry, you are on mute.","SÓ-ri, iu ar on miut","Perdón, tienes el micrófono silenciado."],
  ["Can you see my screen?","kan iu si mai skrin","¿Pueden ver mi pantalla?"],
  ["Your audio is cutting out.","iur Ó-di-ou is KÁ-tin áut","Tu audio se está cortando."],
  ["I will send you the link.","ái uíl send iu de link","Te voy a mandar el enlace."],
  ["I forgot my password.","ái for-GÁT mai PÁS-uerd","Olvidé mi contraseña."],
  ["Try restarting your computer.","trái ri-STÁR-tin iur kom-PIÚ-ter","Intenta reiniciar tu computadora."],
  ["I need to download the file.","ái nid tu DÁUN-loud de fáil","Necesito descargar el archivo."],
  ["My internet connection is slow today.","mai Í-ner-net ko-NÉK-shon is slóu tu-DÉI","Mi conexión a internet está lenta hoy."]
 ],
 q:[
  ["Tu compañero habla pero no se oye. Le dices…",["You're on mute.","You're on screen.","You're on link.","You're on file."],"On mute: en silencio."],
  ["«¿Pueden ver mi pantalla?» se dice…",["Can you see my screen?","Can you watch my computer?","Do you look my screen?","Can you see my page?"],"Screen es pantalla."],
  ["«El audio se está cortando» se dice…",["Your audio is cutting out.","Your audio is turning off.","Your audio is clicking on.","Your audio is logging out."],"Cut out: entrecortarse."],
  ["Para entrar a tu cuenta tienes que…",["log in","log out","back up","cut out"],"Log in es iniciar sesión."],
  ["Forgot my ___ means olvidé mi contraseña.",["password","link","screen","update"],"Password es contraseña."],
  ["«Descargar un archivo» se dice…",["download a file","upload a file","restart a file","mute a file"],"Download: descargar; upload: subir."],
  ["Click ___ the blue button.",["on","in","at","by"],"Se dice click on."],
  ["«Reiniciar» se dice…",["restart","update","download","attach"],"Restart es reiniciar."]
 ]},

{t:"Modales en pasado: must have, might have, can't have", lv:"B2", st:4,
 g:"Hacer deducciones lógicas sobre algo que ya pasó.",
 x:[
  ["La fórmula", "Modal + have + participio. Sirve para adivinar o deducir qué pasó antes, según las pistas que tienes ahora.",
   [["must have + participio","seguro que pasó: He must have forgotten."],["might / could have + participio","puede que haya pasado: She might have missed the bus."],["can't / couldn't have + participio","imposible que haya pasado: He can't have said that."]]],
  ["Cómo suenan al hablar", "Igual que should have, los nativos reducen el have a un sonido muy suave: must have suena «MÁS-tav» o «MÁS-ta»; might have suena «MÁI-tav»; can't have suena «KÁN-tav»."],
  ["Diferencia con should have", "Should have es reproche o arrepentimiento (debiste haberlo hecho). Must have es deducción (seguro que lo hiciste). She must have studied a lot = seguro estudió mucho, porque sacó 10."]
 ],
 tip:"El opuesto de must have para deducciones NO es «mustn't have». Usa can't have o couldn't have.",
 v:[["must have","MÁS-tav","seguro que ha / debió haber"],["might have","MÁI-tav","puede que haya"],["can't have","KÁN-tav","no puede haber"],["forgotten","for-GÁ-ten","olvidado"],["left","left","dejado, salido"],["taken","TÉI-ken","tomado"],["traffic","TRÁ-fik","tráfico"],["mistake","mis-TÉIK","error"]],
 s:[
  ["He must have forgotten our meeting.","ji MÁS-tav for-GÁ-ten áur MÍ-tin","Seguro olvidó nuestra junta."],
  ["She might have missed the bus.","shi MÁI-tav mist de bas","Puede que haya perdido el autobús."],
  ["You can't have finished already!","iu KÁN-tav FÍ-nisht ol-RÉ-di","¡No puede ser que ya hayas terminado!"],
  ["I must have left my keys at home.","ái MÁS-tav left mai kis at jóum","Seguro dejé mis llaves en casa."],
  ["They could have taken a different road.","déi KÚ-dav TÉI-ken a DÍ-frent róud","Pudieron haber tomado otro camino."],
  ["It must have rained last night.","it MÁS-tav réind last náit","Seguro llovió anoche."],
  ["He couldn't have done it alone.","ji KÚ-dent jav dan it a-LÓUN","No pudo haberlo hecho solo."],
  ["She might have been stuck in traffic.","shi MÁI-tav bin stak in TRÁ-fik","Puede que haya estado atorada en el tráfico."]
 ],
 q:[
  ["La calle está mojada. Dices: It ___ rained last night.",["must have","can't have","shouldn't have","must to have"],"Deducción casi segura: must have."],
  ["No estás seguro por qué no llegó. Dices: He ___ missed the train.",["might have","must to have","can't have","is have"],"Posibilidad en pasado: might have."],
  ["Imposible que él haya roto eso; no estaba aquí. He ___ done it.",["can't have","mustn't have","must have","might have"],"Imposible en pasado: can't have."],
  ["I must have ___ my wallet on the bus.",["left","leave","leaving","leaves"],"Modal + have + participio: left."],
  ["She might have ___ stuck in traffic.",["been","be","was","being"],"Participio de be: been."],
  ["El opuesto de «He must have known» es…",["He can't have known.","He mustn't have known.","He might not know.","He didn't must know."],"Para deducción imposible se usa can't have."],
  ["You ___ have worked very hard; the result is amazing.",["must","can't","shouldn't","won't"],"Deducción lógica positiva: must have."],
  ["They could have ___ the wrong bus.",["taken","took","take","taking"],"Participio de take: taken."]
 ]},

{t:"Fluidez real: muletillas y conectores al hablar", lv:"B2", st:4,
 g:"Ganar tiempo para pensar y sonar natural sin quedarte en silencio.",
 x:[
  ["No te quedes callado pensando", "Cuando un nativo necesita dos segundos para armar su idea, no se queda en silencio incómodo: usa palabras puente. Aprenderlas te quita la presión al hablar.",
   [["Well…","Bueno… / Pues…"],["Let me think…","Déjame pensar…"],["You know…","Ya sabes… / O sea…"],["I mean…","O sea, quiero decir…"],["To be honest…","Para ser honesto…"]]],
  ["Explicar y matizar", "Estas frases conectan tu punto con suavidad y suenan muy naturales en entrevistas o pláticas:",
   [["The thing is…","Lo que pasa es que…"],["Basically…","Básicamente…"],["Actually…","De hecho / En realidad…"],["On the other hand…","Por otro lado…"],["At the end of the day…","Al final del día…"]]],
  ["Regla de oro", "Usa una o dos por idea, no en cada frase. Well, to be honest, the thing is… funciona para abrir una respuesta difícil sin sonar seco ni robótico."]
 ],
 tip:"Cuando quieras aclarar algo que dijiste mal, di «I mean…» (quiero decir…). Es la muletilla más útil del inglés.",
 v:[["well","uél","bueno, pues"],["I mean","ái min","o sea, quiero decir"],["to be honest","tu bi Á-nest","para ser honesto"],["the thing is","de zin is","lo que pasa es que"],["basically","BÉI-si-kli","básicamente"],["you know","iu nóu","ya sabes"],["let me think","let mi zink","déjame pensar"],["kind of","KÁIND-ov","como que, algo"]],
 s:[
  ["Well, let me think about it.","uél, let mi zink a-BÁUT it","Bueno, déjame pensarlo."],
  ["To be honest, I was a little nervous.","tu bi Á-nest, ái uás a LÍ-tol NÉR-vas","Para ser honesto, estaba un poco nervioso."],
  ["The thing is, I don't have enough time.","de zin is, ái dóunt jav i-NÁF táim","Lo que pasa es que no tengo suficiente tiempo."],
  ["I mean, it is not a bad idea.","ái min, it is nat a bad ai-DÍ-a","O sea, no es mala idea."],
  ["Basically, we need to start over.","BÉI-si-kli, uí nid tu start ÓU-ver","Básicamente, tenemos que empezar de nuevo."],
  ["Actually, I prefer the other one.","ÁK-chu-a-li, ái pri-FÉR di Á-der uán","De hecho, prefiero el otro."],
  ["At the end of the day, it worked out.","at di end ov de déi, it uérkt áut","Al final del día, salió bien."],
  ["On the other hand, it is much cheaper.","on di Á-der jand, it is mach CHÍ-per","Por otro lado, es mucho más barato."]
 ],
 q:[
  ["Necesitas dos segundos para pensar tu respuesta. Empiezas con…",["Well, let me think…","Stop talking…","I am think…","Because yes…"],"Well, let me think… te da tiempo con naturalidad."],
  ["«Lo que pasa es que…» se dice…",["The thing is…","The pass is…","What passes is…","The stuff are…"],"The thing is… introduce la razón real."],
  ["Quieres aclarar o corregir algo que acabas de decir. Usas…",["I mean…","I say…","I tell…","I mean to…"],"I mean significa o sea / quiero decir."],
  ["«Para ser honesto» se dice…",["To be honest","For be honest","To being honest","Be honestly"],"To be honest."],
  ["«Por otro lado» se dice…",["On the other hand","In the other side","By other hand","On another hands"],"On the other hand."],
  ["«Básicamente» se dice…",["Basically","Basicly","Basical","In basic"],"Basically."],
  ["«Al final del día» se dice…",["At the end of the day","In the final of day","At finish of the day","On the end day"],"At the end of the day."],
  ["¿Cuál frase suaviza una respuesta difícil?",["To be honest, I am not sure.","No.","I no know.","Wrong question."],"To be honest suaviza el tono."]
 ]}
]);

/* Nuevo orden pedagógico (60 unidades; conserva todos los índices anteriores sin moverlos). */
ORDER = [
  0,1,2,3,
  4,5,32,6,7,33,8,9,34,10,11,12,13,35,36,37,
  14,15,16,17,18,19,38,39,20,40,41,21,42,43,55,
  22,46,23,47,24,25,26,56,27,44,45,48,49,57,
  28,50,58,51,29,30,59,52,31,53,54
];

/* 5 historias nuevas correspondientes a las unidades 55 a 59 */
STORIES = STORIES.concat([
["The Friday deadline", [["My manager gave me a report to finish by Friday.","Mi gerente me dio un reporte para terminar a más tardar el viernes."],["I stayed at the office until seven every day.","Me quedé en la oficina hasta las siete todos los días."],["During the week, I worked for ten hours a day.","Durante la semana, trabajé diez horas al día."],["I did it to show that I am ready for a promotion.","Lo hice para demostrar que estoy listo para un ascenso."],["On Friday morning, I sent it for my boss to review.","El viernes en la mañana, lo envié para que mi jefe lo revisara."]],
 [["When was the report due?",["By Friday","On Sunday","Until Monday","During the weekend"]],["How late did he stay at the office?",["Until seven","Until five","For seven days","By noon"]],["Why did he work so hard?",["To show he is ready for a promotion","For buy a car","During his vacation","Because he was bored"]]]],
["A busy Monday", [["First thing Monday, I had to set up a team meeting.","A primera hora del lunes, tuve que programar una junta de equipo."],["Then a new employee needed help to fill out his papers.","Luego un empleado nuevo necesitó ayuda para llenar sus papeles."],["At noon, they called off the afternoon training.","Al mediodía, cancelaron la capacitación de la tarde."],["That gave me time to catch up on my emails.","Eso me dio tiempo para ponerme al corriente con mis correos."],["After work, I went to the gym to work out and relax.","Después del trabajo, fui al gimnasio a hacer ejercicio y relajarme."]],
 [["What did he set up first?",["A team meeting","A printer","A vacation","A party"]],["What was called off?",["The afternoon training","The morning meeting","Lunch","His shift"]],["What did he do after work?",["He worked out at the gym","He filled out forms","He put off his emails","He went to sleep"]]]],
["The video call", [["Today I had an important video call with a client.","Hoy tuve una videollamada importante con un cliente."],["I clicked on the link five minutes early.","Hice clic en el enlace cinco minutos antes."],["When I started talking, the client said: Sorry, you are on mute.","Cuando empecé a hablar, el cliente dijo: Perdón, estás en silencio."],["Later, my audio started cutting out because my connection was slow.","Más tarde, mi audio se empezó a cortar porque mi conexión estaba lenta."],["I restarted my router, shared my screen, and everything went great.","Reinicié mi módem, compartí mi pantalla y todo salió muy bien."]],
 [["What happened when he started talking?",["He was on mute","He forgot his password","The client left","His screen broke"]],["Why was the audio cutting out?",["His connection was slow","He was too loud","He didn't have a link","It was raining"]],["How did he fix the problem?",["He restarted his router","He canceled the call","He bought a new laptop","He sent a letter"]]]],
["The missing keys", [["When I got to the parking lot, I could not find my car keys.","Cuando llegué al estacionamiento, no encontraba las llaves de mi carro."],["I thought: I must have left them on my desk.","Pensé: Seguro las dejé en mi escritorio."],["My coworker said I might have dropped them in the hallway.","Mi compañero dijo que tal vez se me cayeron en el pasillo."],["I knew I couldn't have left them at home, because I drove to work!","Sabía que no pude haberlas dejado en casa, ¡porque vine manejando!"],["Finally, I checked my jacket pocket, and there they were.","Por fin revisé el bolsillo de mi chamarra, y ahí estaban."]],
 [["Where did he think he had left the keys?",["On his desk","At home","In the car","At the store"]],["Why couldn't he have left them at home?",["Because he drove to work","Because he lost his wallet","Because his wife has them","Because he walked"]],["Where were the keys?",["In his jacket pocket","In the hallway","On his desk","At home"]]]],
["The honest answer", [["In my interview, the manager asked about my biggest weakness.","En mi entrevista, el gerente preguntó por mi mayor debilidad."],["I said: Well, let me think. To be honest, I used to be shy about speaking English.","Dije: Bueno, déjame pensar. Para ser honesto, antes me daba pena hablar inglés."],["The thing is, I knew the grammar, you know, but I needed more practice.","Lo que pasa es que sabía la gramática, ya sabes, pero necesitaba más práctica."],["I mean, I started practicing out loud every single day.","O sea, empecé a practicar en voz alta todos los días."],["At the end of the day, my confidence grew, and I got the job.","Al final del día, mi confianza creció y conseguí el trabajo."]],
 [["What did the manager ask about?",["His biggest weakness","His salary","His favorite food","His car"]],["What was his problem before?",["He was shy about speaking English","He couldn't read","He had no experience","He was always late"]],["What happened at the end of the day?",["He got the job","He quit","He forgot the answer","He stayed shy"]]]]
]);

/* 4 diálogos nuevos */
DIALOGS = DIALOGS.concat([
{t:"Videollamada con fallas de audio", lv:"B1", g:"industria", intro:"Estás en una junta en línea y hay problemas técnicos.",
 turns:[
  ["Hi everyone! Can you hear me okay?","¡Hola a todos! ¿Me escuchan bien?",["Yes, I can hear you clearly.","Yes, I am hearing you good.","No, I am mute."],"Respuesta clara y natural con can."],
  ["Great. Wait, Alex, are you talking? You are on mute.","Excelente. Espera, Alex, ¿estás hablando? Estás en silencio.",["Oh, sorry! Can you hear me now?","Oh, sorry! I am screen now.","Yes, I mute you."],"Te disculpas y confirmas si ya te escuchan."],
  ["Yes, much better. Can you see my screen?","Sí, mucho mejor. ¿Pueden ver mi pantalla?",["Yes, I can see the chart.","Yes, I look your computer.","No, I see password."],"Confirmas que ves lo que comparte."],
  ["Now your audio is cutting out a little.","Ahora tu audio se está cortando un poco.",["Sorry, my connection is slow. Let me turn off my camera.","Sorry, I cut my audio.","My internet is cutting me."],"Explicas la causa y propones una solución práctica."],
  ["That fixed it! Could you send us the report by five?","¡Eso lo arregló! ¿Nos podrías mandar el reporte a más tardar a las cinco?",["Sure, I will email it to everyone before five.","Sure, I send yesterday.","No, I am by five."],"Confirmas el compromiso con will."]
 ]},
{t:"Llevar el auto al mecánico", lv:"A2", g:"auto", intro:"Tu carro hace un ruido raro y lo llevas al taller.",
 turns:[
  ["Good morning! What seems to be the problem with your car?","¡Buenos días! ¿Cuál parece ser el problema con su carro?",["The brakes are making a strange noise.","The car is sick.","I have a mechanic."],"Describes el síntoma con presente continuo."],
  ["Okay. Do you also need an oil change?","Está bien. ¿También necesita cambio de aceite?",["Yes, please. And can you check the tires?","Yes, I change oil me.","No, the oil is tires."],"Pides el servicio extra con can you check…?"],
  ["Sure. We can take a look right now.","Claro. Podemos revisarlo ahorita mismo.",["How much will it cost, approximately?","How many cost is it?","How long is the money?"],"Preguntas el costo aproximado con How much will it cost?"],
  ["About one hundred and fifty dollars. It will be ready by four.","Unos ciento cincuenta dólares. Estará listo a más tardar a las cuatro.",["That sounds fair. Can I leave the car here?","That is four dollars.","No, I am ready."],"That sounds fair: me parece justo."],
  ["Yes, just leave your keys and phone number.","Sí, solo deje sus llaves y su número de teléfono.",["Here you go. Please call me when it is ready.","Here you are ready.","Thank you, goodbye car."],"Here you go + petición clara."]
 ]},
{t:"Devolver un producto en la tienda", lv:"A2", g:"vida", intro:"Compraste unos zapatos pero te quedaron chicos y quieres cambiarlos.",
 turns:[
  ["Hi! How can I help you today?","¡Hola! ¿En qué le puedo ayudar hoy?",["I would like to return these shoes.","I want back my shoes.","These shoes return me."],"I would like to return…: quisiera devolver…"],
  ["No problem. Is there anything wrong with them?","Sin problema. ¿Tienen algún defecto?",["No, they are just too small for me.","No, they are wrong.","Yes, I am small."],"Explicas el motivo con too small."],
  ["Do you have your receipt?","¿Trae su recibo?",["Yes, here it is.","Yes, I am receipt.","No, here they are."],"Receipt es singular: here it is."],
  ["Would you like a refund or a bigger size?","¿Quiere un reembolso o una talla más grande?",["A bigger size, if you have one.","Yes, I would like.","Refund is bigger."],"Escoges una de las dos opciones."],
  ["Let me check. Yes, here is a size nine.","Déjeme revisar. Sí, aquí tiene talla nueve.",["Awesome, thank you so much!","You are welcome!","I am nine years old."],"Agradeces con naturalidad."]
 ]},
{t:"Negociar horario o pedir aumento", lv:"B2", g:"trabajo", intro:"Hablas con tu gerente después de un año de buenos resultados.",
 turns:[
  ["Hi Alex, you wanted to talk?","Hola Alex, ¿querías hablar?",["Yes, thanks for making time. Do you have five minutes?","Yes, give me more money now.","I want to talk you."],"Empiezas cortés y profesional."],
  ["Of course. What is on your mind?","Por supuesto. ¿Qué tienes en mente?",["I have been here for over a year, and I would like to discuss my pay.","I am here one year, pay me.","My mind is a raise."],"Presente perfecto + I would like to discuss…"],
  ["I appreciate your hard work. What did you have in mind?","Valoro tu esfuerzo. ¿Qué tenías en mente?",["Since I took on extra tasks, I was hoping for a small raise.","Because I work, give me double.","I hope you give me money."],"I was hoping for… suena firme pero respetuoso."],
  ["Let me check the budget and get back to you on Monday.","Déjame revisar el presupuesto y te aviso el lunes.",["I understand. Thank you for considering it.","No, tell me right now.","I am considering you."],"Agradeces y respetas el proceso."],
  ["Also, does your current schedule still work for you?","Además, ¿tu horario actual todavía te queda bien?",["Actually, would it be possible to start an hour earlier?","I want early schedule.","No, I don't work schedule."],"Would it be possible to…? es ideal para negociar."]
 ]}
]);

/* 2 metas nuevas: Oficina/Industria y Auto/Camino */
GOALS = GOALS.concat([
{id:"industria", name:"Oficina, industria y juntas", desc:"Operación, calidad, reportes, inventario y juntas de trabajo.",
 packs:[
  {t:"Operación y planta", lv:"Meta",
   v:[["safety","SÉI-fti","seguridad industrial"],["quality","KUÁ-li-ti","calidad"],["inventory","ÍN-ven-to-ri","inventario"],["shipment","SHÍP-ment","embarque, envío"],["supplier","sa-PLÁI-er","proveedor"],["maintenance","MÉIN-te-nans","mantenimiento"],["bottleneck","BÁ-tol-nek","cuello de botella"],["warehouse","UÉR-jaus","almacén"],["helmet","JÉL-met","casco"],["equipment","i-KUÍP-ment","equipo, maquinaria"]],
   s:[["Safety always comes first.","SÉI-fti ÓL-ueis kams ferst","La seguridad siempre es primero."],["We need to check the inventory.","uí nid tu chek di ÍN-ven-to-ri","Necesitamos revisar el inventario."],["The shipment arrived on time.","de SHÍP-ment a-RÁIVD on táim","El embarque llegó a tiempo."],["We found a bottleneck in the line.","uí fáund a BÁ-tol-nek in de láin","Encontramos un cuello de botella en la línea."],["The machine needs maintenance.","de ma-SHÍN nids MÉIN-te-nans","La máquina necesita mantenimiento."],["Please wear your safety helmet.","plíis uér iur SÉI-fti JÉL-met","Por favor usa tu casco de seguridad."],["Our supplier sent the parts.","áur sa-PLÁI-er sent de parts","Nuestro proveedor envió las piezas."],["The quality is much better now.","de KUÁ-li-ti is mach BÉ-der náu","La calidad está mucho mejor ahora."]]},
  {t:"Juntas y reportes", lv:"Meta",
   v:[["report","ri-PÓRT","reporte"],["goal","góul","meta, objetivo"],["issue","Í-shu","problema, asunto"],["solution","so-LÚ-shon","solución"],["budget","BÁ-yet","presupuesto"],["priority","prai-Ó-ri-ti","prioridad"],["approve","a-PRÚV","aprobar"],["chart","chart","gráfica"],["update","AP-deit","actualización"],["improve","im-PRÚV","mejorar"]],
   s:[["Let's review the weekly report.","lets ri-VIÚ de UÍK-li ri-PÓRT","Revisemos el reporte semanal."],["What is our top priority?","uát is áur tap prai-Ó-ri-ti","¿Cuál es nuestra prioridad principal?"],["We need a quick solution.","uí nid a kuík so-LÚ-shon","Necesitamos una solución rápida."],["This chart shows the progress.","dis chart shóus de PRÁ-gres","Esta gráfica muestra el avance."],["Can you give us a quick update?","kan iu guiv as a kuík AP-deit","¿Nos puedes dar una actualización rápida?"],["We stayed within the budget.","uí stéid ui-DÍN de BÁ-yet","Nos mantuvimos dentro del presupuesto."],["The manager approved the plan.","de MÁ-ni-yer a-PRÚVD de plan","El gerente aprobó el plan."],["We want to improve the process.","uí uánt tu im-PRÚV de PRÁ-ses","Queremos mejorar el proceso."]]}
 ]},
{id:"auto", name:"Auto, camino y emergencias", desc:"Mecánico, llantas, gasolina, seguros y manejar en carretera.",
 packs:[
  {t:"El carro y el mecánico", lv:"Meta",
   v:[["tire","táir","llanta"],["flat tire","flat táir","llanta ponchada"],["battery","BÁ-te-ri","batería"],["oil change","óil chéinch","cambio de aceite"],["mechanic","me-KÁ-nik","mecánico"],["brakes","bréiks","frenos"],["engine","ÉN-yin","motor"],["trunk","trank","cajuela"],["gas station","gas STÉI-shon","gasolinera"],["tow truck","tóu trak","grúa"]],
   s:[["I have a flat tire.","ái jav a flat táir","Tengo una llanta ponchada."],["My car battery is dead.","mai kar BÁ-te-ri is ded","La batería de mi carro se descargó."],["I need an oil change.","ái nid an óil chéinch","Necesito un cambio de aceite."],["The brakes are making a noise.","de bréiks ar MÉI-kin a nóis","Los frenos están haciendo un ruido."],["Where is the nearest gas station?","uér is de NÍ-rest gas STÉI-shon","¿Dónde está la gasolinera más cercana?"],["We need to call a tow truck.","uí nid tu kol a tóu trak","Necesitamos llamar a una grúa."],["Open the trunk, please.","ÓU-pen de trank, plíis","Abre la cajuela, por favor."],["The engine won't start.","di ÉN-yin uóunt start","El motor no enciende."]]},
  {t:"En la carretera y seguros", lv:"Meta",
   v:[["highway","JÁI-uei","autopista, carretera"],["exit","ÉK-sit","salida"],["parking","PÁR-kin","estacionamiento"],["license","LÁI-sens","licencia"],["ticket","TÍ-ket","multa; boleto"],["accident","ÁK-si-dent","accidente"],["mirror","MÍ-ror","espejo"],["headlights","JÉD-laits","faros, luces"],["speed limit","spid LÍ-mit","límite de velocidad"],["traffic","TRÁ-fik","tráfico"]],
   s:[["Take the next exit.","téik de nekst ÉK-sit","Toma la siguiente salida."],["Where can I find parking?","uér kan ái fáind PÁR-kin","¿Dónde puedo encontrar estacionamiento?"],["Can I see your driver's license?","kan ái si iur DRÁI-vers LÁI-sens","¿Me permite su licencia de conducir?"],["I got a speeding ticket.","ái gat a SPÍ-din TÍ-ket","Me pusieron una multa por exceso de velocidad."],["Turn on your headlights.","tern on iur JÉD-laits","Prende tus luces."],["There is heavy traffic on the highway.","der is JÉ-vi TRÁ-fik on de JÁI-uei","Hay mucho tráfico en la carretera."],["Always check your mirrors.","ÓL-ueis chek iur MÍ-rors","Siempre revisa tus espejos."],["What is the speed limit here?","uát is de spid LÍ-mit jir","¿Cuál es el límite de velocidad aquí?"]]}
 ]}
]);

/* 2 lecciones nuevas de sonidos */
SOUNDS = SOUNDS.concat([
  {t:"Letras mudas (Silent letters)", p:"En inglés muchas letras se escriben pero NO se pronuncian. Decirlas delata de inmediato la lectura literal. Escucha cada palabra y fíjate cuál letra desaparece.",
   pairs:[[["knife","náif (k muda)","cuchillo"],["know","nóu (k muda)","saber"]],[["island","ÁI-land (s muda)","isla"],["receipt","ri-SÍT (p muda)","recibo"]],[["debt","det (b muda)","deuda"],["doubt","dáut (b muda)","duda"]],[["listen","LÍ-sen (t muda)","escuchar"],["castle","KÁ-sol (t muda)","castillo"]],[["half","jaf (l muda)","mitad"],["walk","uók (l muda)","caminar"]]]},
  {t:"Los 3 sonidos de -ed al final", p:"Al pronunciar el pasado regular, el final -ed casi nunca se lee «ed». Suena /t/ tras sonidos sin voz (worked), /d/ tras sonidos con voz (called) y solo suena /id/ tras t o d (wanted, needed).",
   pairs:[[["worked","uérkt (/t/)","trabajó"],["wanted","UÁN-tid (/id/)","quiso"]],[["watched","uácht (/t/)","vio"],["waited","UÉI-tid (/id/)","esperó"]],[["called","kold (/d/)","llamó"],["needed","NÍ-did (/id/)","necesitó"]],[["cleaned","klind (/d/)","limpió"],["started","STÁR-tid (/id/)","empezó"]]]}
]);

/* Datos dedicados para el minijuego de terminaciones -ed */
var ED_QUIZ = [
  ["worked","/t/","uérkt","k es sonido sin voz → /t/"],
  ["watched","/t/","uácht","ch es sonido sin voz → /t/"],
  ["stopped","/t/","stapt","p es sonido sin voz → /t/"],
  ["helped","/t/","jelpt","p es sonido sin voz → /t/"],
  ["finished","/t/","FÍ-nisht","sh es sonido sin voz → /t/"],
  ["called","/d/","kold","l vibra (con voz) → /d/"],
  ["lived","/d/","livd","v vibra (con voz) → /d/"],
  ["cleaned","/d/","klind","n vibra (con voz) → /d/"],
  ["played","/d/","pléid","termina en sonido vocal → /d/"],
  ["moved","/d/","muvd","v vibra (con voz) → /d/"],
  ["wanted","/id/","UÁN-tid","termina en t → /id/"],
  ["needed","/id/","NÍ-did","termina en d → /id/"],
  ["started","/id/","STÁR-tid","termina en t → /id/"],
  ["waited","/id/","UÉI-tid","termina en t → /id/"],
  ["decided","/id/","di-SÁI-did","termina en d → /id/"]
];

/* 2 categorías nuevas de frases reales */
PHRASES = PHRASES.concat([
  ["Videollamadas y oficina", [["Sorry, you are on mute.","Perdón, estás en silencio."],["Can you see my screen?","¿Pueden ver mi pantalla?"],["Your audio is cutting out.","Tu audio se está cortando."],["I will send you the link.","Te mando el enlace."],["Let's schedule a quick call.","Programemos una llamada rápida."],["I will get back to you today.","Te respondo hoy mismo."]]],
  ["Con el auto y en carretera", [["I have a flat tire.","Tengo una llanta ponchada."],["My battery is dead.","Se descargó mi batería."],["Where is the nearest gas station?","¿Dónde está la gasolinera más cercana?"],["I need an oil change.","Necesito un cambio de aceite."],["Please call a tow truck.","Por favor llame a una grúa."],["Where can I park?","¿Dónde me puedo estacionar?"]]]
]);

/* 12 verbos irregulares extra esenciales (total 48) */
IRREG = IRREG.concat([
  ["become","became","become","llegar a ser"],["begin","began","begun","empezar"],
  ["break","broke","broken","romper"],["build","built","built","construir"],
  ["choose","chose","chosen","escoger"],["fall","fell","fallen","caer"],
  ["fly","flew","flown","volar"],["grow","grew","grown","crecer"],
  ["hear","heard","heard","oír"],["hold","held","held","sostener"],
  ["keep","kept","kept","guardar, seguir"],["wear","wore","worn","llevar puesto"]
]);

/* Guía fonética extra para todas las palabras nuevas de data6.js */
(function () {
  var extraPron = {
    "accident":"ÁK-si-dent","amazing":"a-MÉI-sin","app":"ap","application":"a-pli-KÉI-shon","approve":"a-PRÚV",
    "approved":"a-PRÚVD","approximately":"a-PRÁK-si-mat-li","asleep":"a-SLÍP","audio":"Ó-di-ou","awesome":"Ó-sam",
    "basically":"BÉI-si-kli","battery":"BÁ-te-ri","became":"bi-KÉIM","become":"bi-KÁM","began":"bi-GÁN",
    "begin":"bi-GUÍN","begun":"bi-GÁN","bottleneck":"BÁ-tol-nek","brakes":"bréiks","bring":"brin",
    "brought":"brot","budget":"BÁ-yet","button":"BÁ-ton","camera":"KÁ-me-ra","can't-have":"KÁN-tav",
    "castle":"KÁ-sol","catch":"kach","chart":"chart","checked":"chekt","chosen":"CHÓU-sen","clearly":"KLÍR-li",
    "click":"klik","clicked":"klikt","client":"KLÁI-ent","computer":"kom-PIÚ-ter","confidence":"KÁN-fi-dens",
    "connection":"ko-NÉK-shon","considering":"kon-SÍ-de-rin","current":"KÉ-rent","customers":"KÁS-to-mers",
    "cutting":"KÁ-tin","dead":"ded","deal":"dil","debt":"det","difficult":"DÍ-fi-kalt","discuss":"dis-KÁS",
    "double":"DÁ-bol","doubt":"dáut","download":"DÁUN-loud","driver's":"DRÁI-vers","dropped":"drapt",
    "employee":"em-PLÓI-i","engine":"ÉN-yin","equipment":"i-KUÍP-ment","event":"i-VÉNT","everyone":"ÉV-ri-uan",
    "extra":"ÉK-stra","fair":"fer","file":"fáil","finally":"FÁI-na-li","flew":"flu","flown":"flóun",
    "froze":"fróus","grammar":"GRÁ-mer","grew":"gru","grown":"gróun","hallway":"JÓL-uei","headlights":"JÉD-laits",
    "held":"jeld","helmet":"JÉL-met","highway":"JÁI-uei","hold":"jóuld","hoping":"JÓU-pin","important":"im-PÓR-tant",
    "internet":"Í-ner-net","interview":"ÍN-ter-viu","inventory":"ÍN-ven-to-ri","island":"ÁI-land","issue":"Í-shu",
    "knife":"náif","laptop":"LÁP-tap","let's":"lets","license":"LÁI-sens","limit":"LÍ-mit","line":"láin",
    "link":"link","log":"log","machine":"ma-SHÍN","maintenance":"MÉIN-te-nans","making":"MÉI-kin",
    "mechanic":"me-KÁ-nik","mirror":"MÍ-ror","mirrors":"MÍ-rors","missing":"MÍ-sin","mute":"miut",
    "nearest":"NÍ-rest","noise":"nóis","oil":"óil","parking":"PÁR-kin","parts":"parts","password":"PÁS-uerd",
    "played":"pléid","practice":"PRÁK-tis","practicing":"PRÁK-ti-sin","printer":"PRÍN-ter","priority":"prai-Ó-ri-ti",
    "process":"PRÁ-ses","progress":"PRÁ-gres","promotion":"pro-MÓU-shon","quality":"KUÁ-li-ti","relax":"ri-LÁKS",
    "report":"ri-PÓRT","restart":"ri-STÁRT","restarted":"ri-STÁR-tid","restarting":"ri-STÁR-tin","review":"ri-VIÚ",
    "router":"RÁU-ter","safety":"SÉI-fti","schedule":"SKÉ-yul","screen":"skrin","seatbelt":"SÍT-belt",
    "shared":"sherd","shipment":"SHÍP-ment","shows":"shóus","shy":"shái","single":"SÍN-gol","solution":"so-LÚ-shon",
    "speed":"spid","speeding":"SPÍ-din","strange":"stréinch","stuck":"stak","supplier":"sa-PLÁI-er","tasks":"tasks",
    "tire":"táir","tires":"táirs","top":"tap","tow":"tóu","traffic":"TRÁ-fik","trunk":"trank","update":"AP-deit",
    "upload":"AP-loud","waited":"UÉI-tid","warehouse":"UÉR-jaus","weakness":"UÍK-nes","weekly":"UÍK-li",
    "wi-fi":"UÁI-fai","within":"ui-DÍN","wore":"uór","worn":"uórn","emails":"Í-meils","filled":"fild",
    "called":"kold","worked":"uérkt","fixed":"fikst","turned":"ternd","checked":"chekt","goal":"góul","basic":"BÉI-sik","build":"bild","chose":"chóus","clicking":"KLÍ-kin","flat":"flat","honestly":"Á-nest-li","letters":"LÉ-ters","logging":"LÓ-guin","mustn't":"MÁ-sent","page":"péich","passes":"PÁ-ses","salary":"SÁ-la-ri","set":"set","side":"sáid","silent":"SÁI-lent","speaking":"SPÍ-kin","still":"stil","stuff":"staf","turning":"TÉR-nin","video":"VÍ-di-ou","verbs":"verbs","phrasal":"FRÉI-sal","ed":"i-di","unmute":"an-MIÚT","mute":"miut","muted":"MIÚ-tid","share":"sher","sharing":"SHÉ-rin","microphone":"MÁI-kro-foun"
  };
  for (var k in extraPron) { if (!PRON[k]) PRON[k] = extraPron[k]; }
})();
