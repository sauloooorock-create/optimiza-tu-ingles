/* Parte 4: unidades nuevas (índices 32 en adelante), sus historias, el orden de la ruta, más diálogos y frases. */
UNITS = UNITS.concat([
{t:"Colores, ropa y cómo describir", lv:"A1", st:1,
 g:"Describir cosas y personas con adjetivos.",
 x:[
  ["El adjetivo va antes", "En español decimos carro rojo. En inglés es al revés: primero la descripción y luego la cosa: a red car. Además, el adjetivo nunca cambia: no tiene plural ni género. Red car, red cars, red house.",
   [["a red car","un carro rojo"],["two red cars","dos carros rojos"],["a big house","una casa grande"],["new shoes","zapatos nuevos"]]],
  ["Con to be va después", "Si usas el verbo to be, el adjetivo va después del verbo, igual que en español: The car is red. My shoes are new."],
  ["Colores y ropa", "Para decir qué llevas puesto se usa wear: I am wearing a blue shirt.",
   [["red · blue · green","rojo · azul · verde"],["black · white · gray","negro · blanco · gris"],["yellow · orange · brown","amarillo · naranja · café"],["shirt · pants · shoes","camisa · pantalón · zapatos"],["jacket · dress · hat","chamarra · vestido · gorra"]]]
 ],
 tip:"No digas «a car red» ni «reds cars». Lo correcto es a red car y red cars.",
 v:[["red","red","rojo"],["blue","blu","azul"],["green","grin","verde"],["black","blak","negro"],["white","uáit","blanco"],["shirt","shert","camisa"],["shoes","shus","zapatos"],["new","niú","nuevo"],["old","óuld","viejo"],["wear","uér","llevar puesto"]],
 s:[
  ["I have a red car.","ai jav a red kar","Tengo un carro rojo."],
  ["She is wearing a blue dress.","shi is UÉ-rin a blu dres","Ella lleva un vestido azul."],
  ["My shoes are new.","mai shus ar niú","Mis zapatos son nuevos."],
  ["He has black hair.","ji jas blak jer","Él tiene el cabello negro."],
  ["I like your green jacket.","ai láik iur grin YÁ-ket","Me gusta tu chamarra verde."],
  ["They live in a big white house.","déi liv in a big uáit jáus","Viven en una casa blanca grande."],
  ["What color is your shirt?","uát KÁ-ler is iur shert","¿De qué color es tu camisa?"],
  ["These pants are too small.","díis pants ar tu smol","Estos pantalones están muy chicos."]
 ],
 q:[
  ["«Un carro rojo» se dice…",["a red car","a car red","a reds car","red a car"],"El adjetivo va antes de la cosa."],
  ["I have two ___ shirts.",["blue","blues","the blue","shirt blue"],"El adjetivo no tiene plural."],
  ["My shoes ___ new.",["are","is","have","wear"],"Shoes es plural: are."],
  ["She is ___ a white dress.",["wearing","wear","wears","to wear"],"Ahora mismo: is wearing."],
  ["What ___ is your car?",["color","colors","red","is color"],"What color is…? pregunta el color."],
  ["«Una casa grande» se dice…",["a big house","a house big","a bigs house","big a house"],"Adjetivo primero: a big house."]
 ]},

{t:"Me, him, her: a quién le pasa", lv:"A1", st:1,
 g:"Usar me, you, him, her, us y them.",
 x:[
  ["Dos juegos de pronombres", "I, he, she, we y they hacen la acción: van antes del verbo. Me, him, her, us y them reciben la acción: van después del verbo o de una palabra como to, for o with.",
   [["I → me","yo → me, a mí"],["you → you","tú → te, a ti"],["he → him","él → lo, le, a él"],["she → her","ella → la, le, a ella"],["it → it","eso → lo"],["we → us","nosotros → nos"],["they → them","ellos → los, les"]]],
  ["En oraciones", "I love her (yo la amo). She loves me (ella me ama). Call him (llámalo). Come with us (ven con nosotros). This is for them (esto es para ellos)."],
  ["Dar algo a alguien", "Con give, send, tell y show puedes decir primero la persona y luego la cosa: Give me the keys. Send her a message. Tell him the truth."]
 ],
 tip:"Después del verbo no va I ni he. «Call he» está mal; lo correcto es Call him.",
 v:[["me","mi","me, a mí"],["him","jim","lo, a él"],["her","jer","la, a ella"],["us","as","nos, a nosotros"],["them","dem","los, a ellos"],["give","guiv","dar"],["tell","tel","decir, contar"],["send","send","enviar"]],
 s:[
  ["Can you help me?","kan iu jelp mi","¿Me puedes ayudar?"],
  ["I know him.","ai nóu jim","Lo conozco."],
  ["Tell her the truth.","tel jer de truz","Dile la verdad."],
  ["Come with us.","kam uíz as","Ven con nosotros."],
  ["I don't like them.","ai dóunt láik dem","No me caen bien."],
  ["Give me the keys, please.","guiv mi de kis, plíis","Dame las llaves, por favor."],
  ["This gift is for you.","dis guift is for iu","Este regalo es para ti."],
  ["She calls me every day.","shi kols mi ÉV-ri déi","Ella me llama todos los días."]
 ],
 q:[
  ["I love ___. (a ella)",["her","she","hers","he"],"Después del verbo: her."],
  ["Call ___ tomorrow. (a él)",["him","he","his","her"],"Después del verbo: him."],
  ["Come with ___. (nosotros)",["us","we","our","ours"],"Después de with: us."],
  ["___ like pizza. (ellos)",["They","Them","Their","Theirs"],"Antes del verbo: they."],
  ["Can you help ___? (a mí)",["me","I","my","mine"],"Después del verbo: me."],
  ["Give ___ the book. (a ellos)",["them","they","their","theirs"],"Después del verbo: them."]
 ]},

{t:"Gustos: like, love, hate", lv:"A1", st:1,
 g:"Decir lo que te gusta y lo que no.",
 x:[
  ["Like no es como gustar", "En español decimos me gusta el café. En inglés la persona hace la acción: I like coffee. No se dice «Me like» ni «Coffee likes me». Con he o she lleva s: She likes coffee."],
  ["Escalera de gustos", "De más a menos:",
   [["I love","me encanta"],["I really like","me gusta mucho"],["I like","me gusta"],["I don't mind","no me molesta"],["I don't like","no me gusta"],["I hate","odio"]]],
  ["Gustar hacer algo", "Si lo que te gusta es una actividad, el verbo lleva -ing: I like cooking. She loves dancing. I hate waiting. Para preguntar: Do you like dancing? Y para decir qué prefieres: I prefer tea."]
 ],
 tip:"No digas «I like cook». Lo correcto es I like cooking.",
 v:[["like","láik","gustar"],["love","lav","amar, encantar"],["hate","jéit","odiar"],["prefer","pri-FÉR","preferir"],["music","MIÚ-sik","música"],["dancing","DÁN-sin","bailar"],["cooking","KÚ-kin","cocinar"],["favorite","FÉI-vo-rit","favorito"]],
 s:[
  ["I like coffee.","ai láik KÓ-fi","Me gusta el café."],
  ["She loves music.","shi lavs MIÚ-sik","A ella le encanta la música."],
  ["I don't like fish.","ai dóunt láik fish","No me gusta el pescado."],
  ["Do you like dancing?","du iu láik DÁN-sin","¿Te gusta bailar?"],
  ["He hates waiting.","ji jéits UÉI-tin","Él odia esperar."],
  ["I love cooking for my family.","ai lav KÚ-kin for mai FÁ-mi-li","Me encanta cocinar para mi familia."],
  ["What is your favorite food?","uát is iur FÉI-vo-rit fud","¿Cuál es tu comida favorita?"],
  ["I prefer tea.","ai pri-FÉR ti","Prefiero el té."]
 ],
 q:[
  ["«Me gusta el café» se dice…",["I like coffee.","Me like coffee.","Coffee likes me.","I am like coffee."],"La persona hace la acción: I like."],
  ["She ___ music.",["loves","love","loving","is love"],"Con she el verbo lleva s."],
  ["I like ___.",["cooking","cook","cooks","to cooking"],"Actividad después de like: -ing."],
  ["He doesn't ___ fish.",["like","likes","liking","liked"],"Después de doesn't va la base."],
  ["___ you like dancing?",["Do","Are","Does","Is"],"Pregunta con you: Do."],
  ["I hate ___.",["waiting","wait","waits","to waiting"],"Actividad después de hate: -ing."]
 ]},

{t:"El cuerpo y la salud", lv:"A1", st:1,
 g:"Decir qué te duele y cómo te sientes.",
 x:[
  ["Partes del cuerpo", "Las más necesarias:",
   [["head · eyes · nose","cabeza · ojos · nariz"],["mouth · teeth · ears","boca · dientes · oídos"],["arm · hand · finger","brazo · mano · dedo"],["leg · foot · feet","pierna · pie · pies"],["back · stomach · chest","espalda · estómago · pecho"]]],
  ["Decir qué te duele", "Hay dos formas. Con hurt: My head hurts (me duele la cabeza). My feet hurt (me duelen los pies). Con ache: I have a headache, a stomachache, a toothache.",
   [["My back hurts.","Me duele la espalda."],["I have a headache.","Tengo dolor de cabeza."],["I have a cold.","Tengo gripa."],["I have a fever.","Tengo fiebre."]]],
  ["Cómo te sientes", "I feel sick (me siento enfermo). I feel dizzy (mareado). I feel better (mejor). En inglés se usa el posesivo con el cuerpo: I wash my hands, no «the hands»."]
 ],
 tip:"El plural de foot es feet y el de tooth es teeth. No existen «foots» ni «tooths».",
 v:[["head","jed","cabeza"],["hand","jand","mano"],["foot","fut","pie"],["back","bak","espalda"],["stomach","STÁ-mak","estómago"],["hurt","jert","doler"],["sick","sik","enfermo"],["medicine","MÉ-di-sin","medicina"]],
 s:[
  ["My head hurts.","mai jed jerts","Me duele la cabeza."],
  ["I have a stomachache.","ai jav a STÁ-mak-eik","Tengo dolor de estómago."],
  ["My feet hurt.","mai fit jert","Me duelen los pies."],
  ["I feel sick today.","ai fil sik tu-DÉI","Me siento enfermo hoy."],
  ["She has a cold.","shi jas a kóuld","Ella tiene gripa."],
  ["I need some medicine.","ai nid sam MÉ-di-sin","Necesito medicina."],
  ["Wash your hands.","uásh iur jands","Lávate las manos."],
  ["I feel better now.","ai fil BÉ-der náu","Ya me siento mejor."]
 ],
 q:[
  ["My head ___.",["hurts","hurt","is hurt me","pains"],"Una cosa: hurts."],
  ["My feet ___.",["hurt","hurts","is hurting","hurting"],"Feet es plural: hurt."],
  ["El plural de foot es…",["feet","foots","feets","foot"],"Foot cambia a feet."],
  ["I ___ a headache.",["have","am","feel a","hurt"],"Tener dolor: I have a headache."],
  ["I ___ sick.",["feel","have","hurt","do"],"Sentirse: I feel sick."],
  ["Wash ___ hands.",["your","the","you","yours"],"Con el cuerpo se usa el posesivo."]
 ]},

{t:"La casa y las cosas del hogar", lv:"A1", st:1,
 g:"Nombrar los cuartos y los objetos de la casa.",
 x:[
  ["Los cuartos", "Las partes de la casa:",
   [["kitchen","cocina"],["bedroom","recámara"],["bathroom","baño"],["living room","sala"],["dining room","comedor"],["yard","patio, jardín"],["garage","cochera"]]],
  ["Muebles y aparatos", "Lo que hay adentro:",
   [["bed · table · chair","cama · mesa · silla"],["couch · door · window","sillón · puerta · ventana"],["fridge · stove · sink","refrigerador · estufa · fregadero"],["washer · dryer","lavadora · secadora"]]],
  ["Quehaceres", "Los quehaceres se dicen con do, make y otros verbos fijos: do the dishes (lavar los trastes), do the laundry (lavar la ropa), make the bed (tender la cama), take out the trash (sacar la basura), clean the house (limpiar la casa)."]
 ],
 tip:"Kitchen (cocina) y chicken (pollo) se confunden mucho. Kitchen empieza con k: KÍ-chen.",
 v:[["kitchen","KÍ-chen","cocina"],["bedroom","BÉD-rum","recámara"],["bathroom","BÁZ-rum","baño"],["living room","LÍ-vin rum","sala"],["bed","bed","cama"],["chair","cher","silla"],["door","dor","puerta"],["trash","trash","basura"]],
 s:[
  ["The kitchen is very small.","de KÍ-chen is VÉ-ri smol","La cocina es muy pequeña."],
  ["There are three bedrooms.","der ar zri BÉD-rums","Hay tres recámaras."],
  ["Where is the bathroom?","uér is de BÁZ-rum","¿Dónde está el baño?"],
  ["Please close the door.","plíis klóus de dor","Por favor cierra la puerta."],
  ["I make my bed every morning.","ai méik mai bed ÉV-ri MÓR-nin","Tiendo mi cama todas las mañanas."],
  ["Can you take out the trash?","kan iu téik áut de trash","¿Puedes sacar la basura?"],
  ["The kids are in the living room.","de kids ar in de LÍ-vin rum","Los niños están en la sala."],
  ["I do the dishes after dinner.","ai du de DÍ-shes ÁF-ter DÍ-ner","Lavo los trastes después de cenar."]
 ],
 q:[
  ["¿Dónde cocinas?",["In the kitchen","In the bedroom","In the bathroom","In the yard"],"Kitchen es la cocina."],
  ["¿Dónde duermes?",["In the bedroom","In the kitchen","In the garage","In the sink"],"Bedroom es la recámara."],
  ["I ___ my bed every morning.",["make","do","clean","take"],"Tender la cama: make the bed."],
  ["I ___ the dishes.",["do","make","take","put"],"Lavar los trastes: do the dishes."],
  ["Take ___ the trash.",["out","off","up","in"],"Sacar la basura: take out the trash."],
  ["Fridge significa…",["refrigerador","estufa","lavadora","fregadero"],"Fridge es el refrigerador."]
 ]},

{t:"El clima y las estaciones", lv:"A1", st:1,
 g:"Hablar del clima, el tema favorito para iniciar una plática.",
 x:[
  ["Siempre con it", "Para el clima se usa it is: It is hot (hace calor). It is cold (hace frío). No se usa «makes» ni «there is»: «It makes cold» está mal.",
   [["It is sunny.","Está soleado."],["It is cloudy.","Está nublado."],["It is windy.","Hace viento."],["It is raining.","Está lloviendo."],["It is snowing.","Está nevando."]]],
  ["Las estaciones y la temperatura", "Spring (primavera), summer (verano), fall (otoño; en Inglaterra dicen autumn) y winter (invierno). En Estados Unidos la temperatura se mide en grados Fahrenheit: 32 es congelación, 70 es agradable y 100 es muchísimo calor."],
  ["Preguntar por el clima", "What is the weather like? o How is the weather? Las dos significan ¿cómo está el clima? Hablar del clima es la forma más común de empezar una plática con un desconocido: Nice day, isn't it?"]
 ],
 tip:"No digas «It makes hot» ni «I have cold». Lo correcto es It is hot y I am cold.",
 v:[["weather","UÉ-der","clima"],["hot","jat","caliente, caluroso"],["cold","kóuld","frío"],["sunny","SÁ-ni","soleado"],["rain","réin","lluvia"],["snow","snóu","nieve"],["summer","SÁ-mer","verano"],["winter","UÍN-ter","invierno"]],
 s:[
  ["It is very hot today.","it is VÉ-ri jat tu-DÉI","Hace mucho calor hoy."],
  ["It is cold in winter.","it is kóuld in UÍN-ter","Hace frío en invierno."],
  ["What is the weather like?","uát is de UÉ-der láik","¿Cómo está el clima?"],
  ["It is sunny and warm.","it is SÁ-ni and uórm","Está soleado y cálido."],
  ["I love the summer.","ai lav de SÁ-mer","Me encanta el verano."],
  ["It snows a lot here.","it snóus a lat jir","Aquí nieva mucho."],
  ["Take a jacket. It is windy.","téik a YÁ-ket. it is UÍN-di","Llévate una chamarra. Hace viento."],
  ["I am cold.","ai am kóuld","Tengo frío."]
 ],
 q:[
  ["«Hace calor» se dice…",["It is hot.","It makes hot.","There is hot.","Is hot."],"El clima se dice con It is."],
  ["«Tengo frío» se dice…",["I am cold.","I have cold.","It is cold me.","I cold."],"Sentir frío: I am cold."],
  ["It is ___. (lloviendo)",["raining","rain","rains","rainy day is"],"Está lloviendo: It is raining."],
  ["What is the weather ___?",["like","how","as","is"],"What is the weather like?"],
  ["La estación más fría es…",["winter","summer","spring","fall"],"Winter es invierno."],
  ["En Estados Unidos, fall es…",["otoño","primavera","verano","caída del clima"],"Fall es otoño."]
 ]},

{t:"Unir ideas: and, but, because, so", lv:"A2", st:2,
 g:"Hacer oraciones más largas y explicar razones.",
 x:[
  ["Las cuatro básicas", "Con estas cuatro palabras dejas de hablar en frases cortas.",
   [["and","y: suma ideas"],["but","pero: contrasta"],["because","porque: da la razón"],["so","así que: da el resultado"],["or","o: da opciones"]]],
  ["Because y so", "Son espejo. Because va antes de la razón: I am tired because I worked a lot. So va antes del resultado: I worked a lot, so I am tired. Para preguntar la razón se usa Why…? y se contesta con Because…"],
  ["Otras muy útiles", "Also y too significan también: too va al final (I like it too). Then significa luego. First… then… after that… sirven para contar cosas en orden."]
 ],
 tip:"Porque es because; por qué es why. Why are you late? Because I missed the bus.",
 v:[["and","and","y"],["but","bat","pero"],["because","bi-KÓS","porque"],["so","sóu","así que"],["or","or","o"],["also","ÓL-sou","también"],["then","den","luego"],["why","uái","por qué"]],
 s:[
  ["I am tired because I worked a lot.","ai am TÁI-erd bi-KÓS ai uérkt a lat","Estoy cansado porque trabajé mucho."],
  ["It was late, so I took a taxi.","it uás léit, sóu ai tuk a TÁK-si","Era tarde, así que tomé un taxi."],
  ["I like tea, but I prefer coffee.","ai láik ti, bat ai pri-FÉR KÓ-fi","Me gusta el té, pero prefiero el café."],
  ["She speaks English and Spanish.","shi spiks ÍN-glish and SPÁ-nish","Ella habla inglés y español."],
  ["Do you want coffee or tea?","du iu uánt KÓ-fi or ti","¿Quieres café o té?"],
  ["Why are you late?","uái ar iu léit","¿Por qué llegas tarde?"],
  ["I like it too.","ai láik it tu","A mí también me gusta."],
  ["First we eat, then we go.","ferst uí it, den uí góu","Primero comemos y luego nos vamos."]
 ],
 q:[
  ["I stayed home ___ I was sick.",["because","so","but","or"],"Because introduce la razón."],
  ["I was sick, ___ I stayed home.",["so","because","or","but why"],"So introduce el resultado."],
  ["I like fish, ___ I don't like chicken.",["but","so","because","or"],"But contrasta."],
  ["Coffee ___ tea?",["or","so","but","because"],"Or da opciones."],
  ["___ are you sad? — Because I lost my job.",["Why","Because","What","So"],"Why pregunta la razón."],
  ["I like it ___. (también)",["too","also it","so","and"],"Too va al final."]
 ]},

{t:"Cómo y cuánto: adverbios, too, enough", lv:"A2", st:2,
 g:"Decir cómo se hace algo y si es demasiado o suficiente.",
 x:[
  ["Adverbios con -ly", "Para decir cómo se hace algo, a muchos adjetivos se les agrega -ly. Equivale a -mente.",
   [["slow → slowly","lento → lentamente"],["quick → quickly","rápido → rápidamente"],["careful → carefully","cuidadoso → con cuidado"],["easy → easily","fácil → fácilmente"],["good → well","bueno → bien (irregular)"],["fast → fast","rápido → rápido (no cambia)"]]],
  ["Very, too y enough", "Very significa muy. Too significa demasiado, y siempre es un problema: It is too expensive (es demasiado caro, no lo puedo comprar). Enough significa suficiente: va después del adjetivo (big enough) y antes de la cosa (enough money)."],
  ["Good o well", "Good describe cosas y personas: a good cook. Well describe acciones: She cooks well. Por eso se dice I speak English well, no «I speak English good»."]
 ],
 tip:"No digas «I speak good English very well good». Sencillo: I speak English well.",
 v:[["slowly","SLÓU-li","despacio"],["quickly","KUÍK-li","rápidamente"],["carefully","KÉR-fu-li","con cuidado"],["well","uél","bien"],["too","tu","demasiado; también"],["enough","i-NÁF","suficiente"],["very","VÉ-ri","muy"],["really","RÍ-li","de verdad, muy"]],
 s:[
  ["Please speak slowly.","plíis spik SLÓU-li","Por favor hable despacio."],
  ["She drives carefully.","shi dráivs KÉR-fu-li","Ella maneja con cuidado."],
  ["You speak English very well.","iu spik ÍN-glish VÉ-ri uél","Hablas inglés muy bien."],
  ["This shirt is too big.","dis shert is tu big","Esta camisa está demasiado grande."],
  ["I don't have enough money.","ai dóunt jav i-NÁF MÁ-ni","No tengo suficiente dinero."],
  ["It is too late to call.","it is tu léit tu kol","Es demasiado tarde para llamar."],
  ["He runs really fast.","ji rans RÍ-li fast","Él corre muy rápido."],
  ["The room is big enough.","de rum is big i-NÁF","El cuarto es lo bastante grande."]
 ],
 q:[
  ["Please drive ___.",["carefully","careful","care","carefuly"],"Cómo se hace: -ly."],
  ["She cooks ___.",["well","good","goodly","very good"],"Para acciones: well."],
  ["I can't buy it. It is ___ expensive.",["too","very enough","enough","so much"],"Too: demasiado."],
  ["I don't have ___ time.",["enough","too","very","well"],"Enough: suficiente."],
  ["He runs ___.",["fast","fastly","fastest","more fast"],"Fast no cambia."],
  ["The box is big ___.",["enough","too","very","well"],"Enough va después del adjetivo."]
 ]},

{t:"Verbo + to o verbo + -ing", lv:"A2", st:2,
 g:"Juntar dos verbos correctamente.",
 x:[
  ["Dos verbos seguidos", "Cuando un verbo va después de otro, el segundo lleva to o lleva -ing. Depende del primer verbo, y se aprende por grupos."],
  ["Grupo con to", "Planes y deseos: want, need, would like, hope, plan, decide, try, learn.",
   [["I want to go.","Quiero ir."],["I need to work.","Necesito trabajar."],["I hope to see you.","Espero verte."],["I decided to stay.","Decidí quedarme."]]],
  ["Grupo con -ing", "Gustos y cosas en curso: enjoy, finish, stop, keep, mind, avoid. Y siempre después de una preposición: thank you for coming, I am good at cooking.",
   [["I enjoy cooking.","Disfruto cocinar."],["I finished working.","Terminé de trabajar."],["Keep trying.","Sigue intentando."],["Stop talking.","Deja de hablar."]]]
 ],
 tip:"Want nunca lleva that ni -ing. «I want that you come» está mal; lo correcto es I want you to come.",
 v:[["want to","uánt tu","querer"],["need to","nid tu","necesitar"],["hope","jóup","esperar, desear"],["decide","di-SÁID","decidir"],["try","trái","intentar"],["enjoy","en-YÓI","disfrutar"],["finish","FÍ-nish","terminar"],["keep","kip","seguir, continuar"]],
 s:[
  ["I want to learn English.","ai uánt tu lern ÍN-glish","Quiero aprender inglés."],
  ["She needs to see a doctor.","shi nids tu si a DÁK-ter","Ella necesita ver a un doctor."],
  ["We decided to stay home.","uí di-SÁI-did tu stéi jóum","Decidimos quedarnos en casa."],
  ["I enjoy cooking.","ai en-YÓI KÚ-kin","Disfruto cocinar."],
  ["He finished working at six.","ji FÍ-nisht UÉR-kin at siks","Terminó de trabajar a las seis."],
  ["Keep trying.","kip TRÁI-in","Sigue intentando."],
  ["Thank you for coming.","zénk iu for KÁ-min","Gracias por venir."],
  ["I want you to come with me.","ai uánt iu tu kam uíz mi","Quiero que vengas conmigo."]
 ],
 q:[
  ["I want ___ a car.",["to buy","buying","buy","to buying"],"Want + to + verbo."],
  ["I enjoy ___.",["cooking","to cook","cook","cooks"],"Enjoy + -ing."],
  ["She needs ___ now.",["to go","going","go","goes"],"Need + to + verbo."],
  ["Thank you for ___ me.",["helping","help","to help","helped"],"Después de preposición: -ing."],
  ["Keep ___.",["trying","to try","try","tried"],"Keep + -ing."],
  ["I want ___ come.",["you to","that you","you","to you"],"Want + persona + to + verbo."]
 ]},

{t:"Preguntas completas: how often, how long, whose", lv:"A2", st:2,
 g:"Hacer cualquier pregunta con la estructura correcta.",
 x:[
  ["La fórmula", "Casi todas las preguntas siguen el mismo orden: palabra de pregunta + ayudante + sujeto + verbo. Where do you live? What did she say? When will they come? Si memorizas este orden, puedes preguntar lo que sea."],
  ["Preguntas con how", "How se combina con otras palabras:",
   [["How often…?","¿cada cuánto…?"],["How long…?","¿cuánto tiempo…?"],["How far…?","¿qué tan lejos…?"],["How much / many…?","¿cuánto / cuántos…?"],["How old…?","¿qué edad…?"],["How about…?","¿qué tal si…?"]]],
  ["Whose, which y what kind", "Whose pregunta de quién es algo: Whose car is this? Which pregunta cuál entre pocas opciones: Which one do you want? What kind of pregunta qué tipo: What kind of music do you like? Para contestar la frecuencia: once a week (una vez por semana), twice a month, every day."]
 ],
 tip:"No olvides el ayudante. «Where you live?» está mal; lo correcto es Where do you live?",
 v:[["how often","jáu Ó-fen","cada cuánto"],["how long","jáu long","cuánto tiempo"],["how far","jáu far","qué tan lejos"],["whose","jus","de quién"],["which","uích","cuál"],["what kind","uát káind","qué tipo"],["once","uáns","una vez"],["twice","tuáis","dos veces"]],
 s:[
  ["How often do you work?","jáu Ó-fen du iu uérk","¿Cada cuánto trabajas?"],
  ["How long does it take?","jáu long das it téik","¿Cuánto tiempo tarda?"],
  ["How far is the airport?","jáu far is de ÉR-port","¿Qué tan lejos está el aeropuerto?"],
  ["Whose phone is this?","jus fóun is dis","¿De quién es este teléfono?"],
  ["Which one do you want?","uích uán du iu uánt","¿Cuál quieres?"],
  ["What kind of music do you like?","uát káind ov MIÚ-sik du iu láik","¿Qué tipo de música te gusta?"],
  ["I go to the gym twice a week.","ai góu tu de yim tuáis a uík","Voy al gimnasio dos veces por semana."],
  ["It takes about an hour.","it téiks a-BÁUT an áur","Tarda como una hora."]
 ],
 q:[
  ["___ do you visit your mother? — Every week.",["How often","How long","How far","Whose"],"Frecuencia: how often."],
  ["___ does the trip take? — Two hours.",["How long","How often","How many","Which"],"Duración: how long."],
  ["___ car is this? — It is Maria's.",["Whose","Who","Which","Who's"],"De quién: whose."],
  ["Where ___ you live?",["do","are","is","does"],"Falta el ayudante do."],
  ["I go there ___ a week. (una vez)",["once","one","one time a","first"],"Una vez: once."],
  ["___ far is the bank?",["How","What","Which","Where"],"Qué tan lejos: how far."]
 ]},

{t:"Viajes y transporte", lv:"A2", st:2,
 g:"Moverte en autobús, avión, taxi y hotel.",
 x:[
  ["By, on, in", "Para decir en qué viajas se usa by: by bus, by car, by plane, by train. A pie es on foot. Para subirte y bajarte: get on y get off el autobús, tren o avión; get in y get out of un carro o taxi."],
  ["En el aeropuerto", "Palabras que vas a ver en los letreros:",
   [["departures","salidas"],["arrivals","llegadas"],["gate","puerta de embarque"],["boarding pass","pase de abordar"],["baggage claim","recolección de equipaje"],["delayed","retrasado"]]],
  ["Preguntas del viajero", "How do I get to…? (¿cómo llego a…?). How long does it take? (¿cuánto tarda?). A one-way ticket (solo ida) o a round-trip ticket (viaje redondo). Is this seat taken? (¿está ocupado este asiento?)."]
 ],
 tip:"Se dice get on the bus pero get in the car. Te subes a lo grande con on y a lo chico con in.",
 v:[["bus","bas","autobús"],["train","tréin","tren"],["plane","pléin","avión"],["airport","ÉR-port","aeropuerto"],["ticket","TÍ-ket","boleto"],["seat","sit","asiento"],["trip","trip","viaje"],["leave","liv","salir, irse"]],
 s:[
  ["I go to work by bus.","ai góu tu uérk bai bas","Voy al trabajo en autobús."],
  ["How do I get to the airport?","jáu du ai guet tu de ÉR-port","¿Cómo llego al aeropuerto?"],
  ["What time does the train leave?","uát táim das de tréin liv","¿A qué hora sale el tren?"],
  ["I need a round-trip ticket.","ai nid a ráund trip TÍ-ket","Necesito un boleto de viaje redondo."],
  ["Is this seat taken?","is dis sit TÉI-ken","¿Está ocupado este asiento?"],
  ["Get off at the next stop.","guet of at de nekst stap","Bájese en la siguiente parada."],
  ["The flight was delayed two hours.","de fláit uás di-LÉID tu áurs","El vuelo se retrasó dos horas."],
  ["Have a good trip!","jav a gud trip","¡Buen viaje!"]
 ],
 q:[
  ["I go to school ___ bus.",["by","on the","in","with"],"Medio de transporte: by."],
  ["Get ___ the bus here. (subirse)",["on","in","up","at"],"Autobús: get on."],
  ["Get ___ the car. (subirse)",["in","on","up","at"],"Carro: get in."],
  ["A ___ ticket. (viaje redondo)",["round-trip","one-way","return back","two-way"],"Viaje redondo: round-trip."],
  ["What time does the train ___?",["leave","leaves","leaving","left"],"Después de does va la base."],
  ["Delayed significa…",["retrasado","cancelado","salida","llegada"],"Delayed: retrasado."]
 ]},

{t:"Dinero, compras y números grandes", lv:"A2", st:2,
 g:"Entender precios, pagar y hablar de dinero.",
 x:[
  ["Leer precios", "Un precio como $4.50 se dice four fifty o four dollars and fifty cents. $19.99 se dice nineteen ninety-nine. Las monedas tienen nombre: penny (1 centavo), nickel (5), dime (10) y quarter (25)."],
  ["Números grandes", "En inglés se usa coma para los miles y punto para los decimales, al revés que en muchos países.",
   [["1,000","one thousand"],["1,500","one thousand five hundred (o fifteen hundred)"],["10,000","ten thousand"],["100,000","one hundred thousand"],["1,000,000","one million"]]],
  ["Verbos del dinero", "Los que más se usan:",
   [["spend","gastar"],["save","ahorrar"],["earn","ganar (sueldo)"],["owe","deber"],["lend / borrow","prestar / pedir prestado"],["afford","poder pagar algo"]]]
 ],
 tip:"Lend es prestar y borrow es pedir prestado. Can I borrow your pen? Can you lend me your pen?",
 v:[["price","práis","precio"],["cheap","chip","barato"],["spend","spend","gastar"],["save","séiv","ahorrar"],["earn","ern","ganar (sueldo)"],["borrow","BÁ-rou","pedir prestado"],["afford","a-FÓRD","poder pagar"],["change","chéinch","cambio"]],
 s:[
  ["How much does it cost?","jáu mach das it kost","¿Cuánto cuesta?"],
  ["It costs twenty dollars.","it kosts TUÉN-ti DÁ-lers","Cuesta veinte dólares."],
  ["I can't afford it.","ai kant a-FÓRD it","No me alcanza."],
  ["I am trying to save money.","ai am TRÁI-in tu séiv MÁ-ni","Estoy tratando de ahorrar."],
  ["Can I borrow five dollars?","kan ai BÁ-rou fáiv DÁ-lers","¿Me prestas cinco dólares?"],
  ["Keep the change.","kip de chéinch","Quédese con el cambio."],
  ["He earns good money.","ji erns gud MÁ-ni","Él gana bien."],
  ["I spent too much this month.","ai spent tu mach dis manz","Gasté demasiado este mes."]
 ],
 q:[
  ["Can I ___ your pen? (pedir prestado)",["borrow","lend","owe","afford"],"Pedir prestado: borrow."],
  ["I can't ___ a new car.",["afford","spend","earn","borrow to"],"No poder pagar: can't afford."],
  ["$4.50 se dice…",["four fifty","four point five dollars","forty-five","four and half fifty"],"Four fifty."],
  ["Una moneda de 25 centavos es un…",["quarter","dime","nickel","penny"],"Quarter: 25 centavos."],
  ["I want to ___ money for a house.",["save","spend","owe","lend"],"Ahorrar: save."],
  ["Keep the ___.",["change","cash","price","money back"],"Quédese con el cambio."]
 ]},

{t:"Who, which, that: unir dos frases", lv:"B1", st:3,
 g:"Describir a una persona o cosa dentro de la misma oración.",
 x:[
  ["Para qué sirven", "En vez de dos frases cortas (I have a friend. He lives in Texas.), haces una sola: I have a friend who lives in Texas. Who, which y that equivalen al que del español."],
  ["Cuál usar", "Who es para personas. Which es para cosas. That sirve para las dos y es el más común al hablar. Where es para lugares.",
   [["the man who called","el hombre que llamó"],["the car that I bought","el carro que compré"],["the house which is for sale","la casa que está en venta"],["the store where I work","la tienda donde trabajo"]]],
  ["Cuándo se puede quitar", "Si después de that viene una persona (I, you, she…), los nativos casi siempre lo omiten: the car that I bought → the car I bought. The movie we saw. The food you made."]
 ],
 tip:"No repitas el sujeto. «The man who he called» está mal; lo correcto es The man who called.",
 v:[["who","ju","que, quien (personas)"],["which","uích","que, el cual (cosas)"],["that","dat","que"],["where","uér","donde"],["neighbor","NÉI-ber","vecino"],["guy","gái","tipo, muchacho"],["place","pléis","lugar"],["thing","zin","cosa"]],
 s:[
  ["I have a friend who lives in Texas.","ai jav a frend ju livs in TÉK-sas","Tengo un amigo que vive en Texas."],
  ["This is the car that I bought.","dis is de kar dat ai bot","Este es el carro que compré."],
  ["She is the woman who helped me.","shi is de UÚ-man ju jelpt mi","Ella es la mujer que me ayudó."],
  ["That is the store where I work.","dat is de stor uér ai uérk","Esa es la tienda donde trabajo."],
  ["The movie we saw was great.","de MÚ-vi uí so uás gréit","La película que vimos estuvo muy buena."],
  ["I need something that works.","ai nid SÁM-zin dat uérks","Necesito algo que funcione."],
  ["Is that the guy who called?","is dat de gái ju kold","¿Ese es el tipo que llamó?"],
  ["I like people who are honest.","ai láik PÍ-pol ju ar Á-nest","Me gusta la gente honesta."]
 ],
 q:[
  ["The man ___ lives next door is nice.",["who","which","where","he"],"Personas: who."],
  ["This is the phone ___ I bought.",["that","who","where","it"],"Cosas: that."],
  ["That is the house ___ I was born.",["where","which it","who","that there"],"Lugares: where."],
  ["The woman ___ called is my boss.",["who","who she","which","where"],"No se repite el sujeto."],
  ["¿Cuál es correcta?",["The movie we saw was good.","The movie we saw it was good.","The movie who we saw was good.","The movie where we saw was good."],"That se puede omitir; it no se repite."],
  ["I like people ___ work hard.",["who","which","where","they"],"Personas: who."]
 ]},

{t:"Contar lo que alguien dijo", lv:"B1", st:3,
 g:"Repetir mensajes, recados y conversaciones.",
 x:[
  ["Say y tell", "Say es decir algo: He said hello. Tell es decirle a alguien: He told me the news. Tell siempre necesita la persona: se dice He told me, nunca «He said me»."],
  ["El verbo retrocede un paso", "Al contar lo que alguien dijo, el verbo pasa al pasado.",
   [["«I am tired» → He said he was tired.","Dijo que estaba cansado."],["«I work here» → She said she worked here.","Dijo que trabajaba aquí."],["«I will call» → He said he would call.","Dijo que llamaría."],["«I can help» → She said she could help.","Dijo que podía ayudar."]]],
  ["Órdenes y preguntas", "Para órdenes: tell + persona + to + verbo. He told me to wait (me dijo que esperara). Para preguntas: ask + if o palabra de pregunta. She asked me if I was ready. He asked me where I lived."]
 ],
 tip:"«He said me» está mal. Usa He told me o He said to me.",
 v:[["said","sed","dijo"],["told","tóuld","le dijo"],["asked","askt","preguntó, pidió"],["would","wud","pasado de will"],["could","kud","pasado de can"],["news","nius","noticia"],["message","MÉ-sich","mensaje"],["if","if","si"]],
 s:[
  ["He said he was tired.","ji sed ji uás TÁI-erd","Dijo que estaba cansado."],
  ["She told me the news.","shi tóuld mi de nius","Ella me contó la noticia."],
  ["They said they would come.","déi sed déi wud kam","Dijeron que vendrían."],
  ["He told me to wait.","ji tóuld mi tu uéit","Me dijo que esperara."],
  ["She asked me if I was ready.","shi askt mi if ai uás RÉ-di","Me preguntó si estaba listo."],
  ["My boss said I could leave early.","mai bos sed ai kud liv ÉR-li","Mi jefe dijo que podía salir temprano."],
  ["What did she say?","uát did shi séi","¿Qué dijo ella?"],
  ["He asked me where I lived.","ji askt mi uér ai livd","Me preguntó dónde vivía."]
 ],
 q:[
  ["He ___ me the truth.",["told","said","say","tells to"],"Con persona: told."],
  ["She ___ she was tired.",["said","told","said me","tell"],"Sin persona: said."],
  ["«I will call» → He said he ___ call.",["would","will","can","did"],"Will pasa a would."],
  ["He told me ___.",["to wait","wait","that wait","waiting to"],"Orden: told me to + verbo."],
  ["She asked me ___ I was hungry.",["if","that","do","what if"],"Pregunta de sí o no: if."],
  ["«I can help» → She said she ___ help.",["could","can","would can","did"],"Can pasa a could."]
 ]},

{t:"He estado haciendo: have been + -ing", lv:"B1", st:3,
 g:"Hablar de acciones que empezaron antes y todavía siguen.",
 x:[
  ["Cómo se forma", "Have o has + been + verbo con -ing. Se usa para algo que empezó en el pasado y sigue ahora, sobre todo si quieres resaltar cuánto tiempo llevas.",
   [["I have been working all day.","He estado trabajando todo el día."],["She has been waiting for an hour.","Ella lleva una hora esperando."],["How long have you been living here?","¿Cuánto llevas viviendo aquí?"]]],
  ["Llevo tiempo haciendo algo", "La forma española «llevo dos años estudiando» se dice justo así: I have been studying for two years. Nunca con presente: «I am studying for two years» está mal."],
  ["For y since otra vez", "For + cantidad de tiempo: for two hours, for a long time. Since + punto de inicio: since Monday, since 2020, since I was a kid. Al hablar se acorta: I've been, she's been."]
 ],
 tip:"«Llevo tres años aquí» no es I am here three years. Es I have been here for three years.",
 v:[["have been","jav bin","he estado"],["all day","ol déi","todo el día"],["lately","LÉIT-li","últimamente"],["for a long time","for a long táim","por mucho tiempo"],["since","sins","desde"],["waiting","UÉI-tin","esperando"],["studying","STÁ-di-in","estudiando"],["feeling","FÍ-lin","sintiendo"]],
 s:[
  ["I have been working all day.","ai jav bin UÉR-kin ol déi","He estado trabajando todo el día."],
  ["She has been waiting for an hour.","shi jas bin UÉI-tin for an áur","Ella lleva una hora esperando."],
  ["How long have you been living here?","jáu long jav iu bin LÍ-vin jir","¿Cuánto tiempo llevas viviendo aquí?"],
  ["I have been studying English for two years.","ai jav bin STÁ-di-in ÍN-glish for tu yirs","Llevo dos años estudiando inglés."],
  ["It has been raining since Monday.","it jas bin RÉI-nin sins MÁN-dei","Ha estado lloviendo desde el lunes."],
  ["What have you been doing?","uát jav iu bin DÚ-in","¿Qué has estado haciendo?"],
  ["I have not been feeling well lately.","ai jav nat bin FÍ-lin uél LÉIT-li","No me he sentido bien últimamente."],
  ["We have been here for a long time.","uí jav bin jir for a long táim","Llevamos mucho tiempo aquí."]
 ],
 q:[
  ["I have ___ working all day.",["been","be","being","was"],"Have + been + -ing."],
  ["She ___ been waiting for an hour.",["has","have","is","was"],"Con she: has."],
  ["How long have you been ___ here?",["living","live","lived","lives"],"Been + -ing."],
  ["I have been studying ___ two years.",["for","since","ago","from"],"Cantidad de tiempo: for."],
  ["It has been raining ___ Monday.",["since","for","during","ago"],"Punto de inicio: since."],
  ["«Llevo un año aquí» se dice…",["I have been here for a year.","I am here one year.","I carry one year here.","I am being here a year."],"Have been + for."]
 ]},

{t:"El pasado del pasado: had + participio", lv:"B1", st:3,
 g:"Ordenar dos hechos del pasado al contar una historia.",
 x:[
  ["Para qué sirve", "Cuando cuentas dos cosas del pasado, la que pasó primero va con had + participio. When I arrived, the bus had left: primero se fue el autobús, luego llegué yo."],
  ["Cómo se forma", "Had + participio, igual para todas las personas. Se acorta a 'd: I'd finished. Negativo: hadn't.",
   [["I had already eaten.","Ya había comido."],["She had never seen snow.","Nunca había visto la nieve."],["They hadn't finished.","No habían terminado."]]],
  ["Palabras que lo acompañan", "Already (ya), never (nunca), just (acababa de), before (antes), by the time (para cuando). By the time we got there, the store had closed: para cuando llegamos, la tienda ya había cerrado."]
 ],
 tip:"Had sirve para todas las personas. No existe «he has had went»: es he had gone.",
 v:[["had","jad","había"],["already","ol-RÉ-di","ya"],["before","bi-FÓR","antes"],["by the time","bai de táim","para cuando"],["left","left","se fue, salió"],["forgotten","for-GÁ-ten","olvidado"],["closed","klóusd","cerrado"],["realized","RÍ-a-laisd","se dio cuenta"]],
 s:[
  ["When I arrived, the bus had left.","uén ai a-RÁIVD, de bas jad left","Cuando llegué, el autobús ya se había ido."],
  ["I had already eaten.","ai jad ol-RÉ-di Í-ten","Ya había comido."],
  ["She had never seen the ocean before.","shi jad NÉ-ver sin di ÓU-shan bi-FÓR","Nunca había visto el mar."],
  ["I realized I had forgotten my keys.","ai RÍ-a-laisd ai jad for-GÁ-ten mai kis","Me di cuenta de que había olvidado mis llaves."],
  ["By the time we got there, the store had closed.","bai de táim uí gat der, de stor jad klóusd","Para cuando llegamos, la tienda había cerrado."],
  ["They had not finished the work.","déi jad nat FÍ-nisht de uérk","No habían terminado el trabajo."],
  ["Had you been there before?","jad iu bin der bi-FÓR","¿Habías estado ahí antes?"],
  ["He said he had lost his phone.","ji sed ji jad lost jis fóun","Dijo que había perdido su teléfono."]
 ],
 q:[
  ["When I arrived, the bus ___ left.",["had","has","have","was"],"Lo que pasó primero: had + participio."],
  ["I had already ___.",["eaten","ate","eat","eating"],"Had + participio: eaten."],
  ["She ___ never seen snow before that day.",["had","have","did","was"],"Had para todas las personas."],
  ["By the time we got there, the store ___ closed.",["had","has","did","is"],"By the time + had."],
  ["I realized I had ___ my keys.",["forgotten","forgot","forget","forgetting"],"Participio de forget: forgotten."],
  ["They ___ finished. (negativo)",["hadn't","haven't had","didn't had","wasn't"],"Negativo: hadn't."]
 ]},

{t:"Yo también, ¿verdad?: so do I y tag questions", lv:"B1", st:3,
 g:"Reaccionar con naturalidad en una conversación.",
 x:[
  ["Yo también y yo tampoco", "La forma fácil es Me too (yo también) y Me neither (yo tampoco). La forma completa usa so o neither + ayudante + I.",
   [["I like pizza. — So do I.","Me gusta la pizza. — A mí también."],["I am tired. — So am I.","Estoy cansado. — Yo también."],["I don't smoke. — Neither do I.","No fumo. — Yo tampoco."],["I can't swim. — Neither can I.","No sé nadar. — Yo tampoco."]]],
  ["¿Verdad? al final", "En español agregamos ¿verdad? o ¿no? En inglés se agrega una mini pregunta con el ayudante al revés: frase positiva, cola negativa; frase negativa, cola positiva.",
   [["It is hot, isn't it?","Hace calor, ¿verdad?"],["You work here, don't you?","Trabajas aquí, ¿no?"],["She can't come, can she?","No puede venir, ¿verdad?"],["You didn't call, did you?","No llamaste, ¿verdad?"]]],
  ["Reacciones cortas", "Really? (¿en serio?). I think so (creo que sí). I don't think so (creo que no). I hope so (eso espero). Exactly (exacto). That's true (es cierto). You're right (tienes razón)."]
 ],
 tip:"Tener razón se dice con to be: You are right. «You have reason» no existe.",
 v:[["me too","mi tu","yo también"],["me neither","mi NÍ-der","yo tampoco"],["so do I","sóu du ái","yo también"],["neither","NÍ-der","tampoco"],["really","RÍ-li","¿en serio?"],["exactly","ek-SÁKT-li","exacto"],["I think so","ai zink sóu","creo que sí"],["right","ráit","correcto"]],
 s:[
  ["I love this song. Me too.","ai lav dis song. mi tu","Me encanta esta canción. A mí también."],
  ["I don't like Mondays. Me neither.","ai dóunt láik MÁN-deis. mi NÍ-der","No me gustan los lunes. A mí tampoco."],
  ["It is cold today, isn't it?","it is kóuld tu-DÉI, Í-sent it","Hace frío hoy, ¿verdad?"],
  ["You work here, don't you?","iu uérk jir, dóunt iu","Trabajas aquí, ¿no?"],
  ["I am hungry. So am I.","ai am JÁN-gri. sóu am ái","Tengo hambre. Yo también."],
  ["I think so.","ai zink sóu","Creo que sí."],
  ["You are right.","iu ar ráit","Tienes razón."],
  ["I don't think so.","ai dóunt zink sóu","Creo que no."]
 ],
 q:[
  ["I like tacos. — ___",["So do I.","So am I.","Neither do I.","So I do."],"Like usa do: So do I."],
  ["I don't smoke. — ___",["Neither do I.","So do I.","Me too.","Neither I do."],"Frase negativa: Neither do I."],
  ["It is hot, ___?",["isn't it","is it","doesn't it","no"],"Positiva con is: cola isn't it."],
  ["You work here, ___?",["don't you","do you","aren't you","isn't it"],"Presente simple: don't you."],
  ["«Tienes razón» se dice…",["You are right.","You have reason.","You have right.","You are reason."],"Con to be: You are right."],
  ["I am tired. — ___",["So am I.","So do I.","Neither am I.","So I am."],"Am usa am: So am I."]
 ]},

{t:"Verbos que se confunden: make o do, say o tell", lv:"B1", st:3,
 g:"Escoger el verbo correcto donde el español solo tiene uno.",
 x:[
  ["Make o do", "Los dos son hacer. Make es crear o producir algo. Do es realizar una actividad o tarea. Muchas combinaciones son fijas y se memorizan.",
   [["make a mistake","cometer un error"],["make money","ganar dinero"],["make a decision","tomar una decisión"],["make a call","hacer una llamada"],["do homework","hacer la tarea"],["do the dishes","lavar los trastes"],["do a favor","hacer un favor"],["do your best","hacer tu mejor esfuerzo"]]],
  ["Otros pares", "Say o tell: say algo, tell a alguien. Speak o talk: speak un idioma, talk con alguien. Look, see, watch: look es mirar a propósito, see es ver sin querer, watch es ver algo que se mueve (tele, un partido). Listen o hear: listen es escuchar con atención, hear es oír."],
  ["Más pares útiles", "Bring es traer hacia acá; take es llevar hacia allá. Know es saber o conocer a alguien; meet es conocer por primera vez. Win es ganar un juego; earn es ganar dinero trabajando. Lose es perder algo; miss es perder el autobús o extrañar."]
 ],
 tip:"Un error se comete con make: I made a mistake. «I did a mistake» está mal.",
 v:[["make","méik","hacer (crear)"],["do","du","hacer (actividad)"],["mistake","mis-TÉIK","error"],["decision","di-SÍ-shon","decisión"],["favor","FÉI-ver","favor"],["watch","uách","ver (tele)"],["listen","LÍ-sen","escuchar"],["bring","brin","traer"]],
 s:[
  ["I made a mistake.","ai méid a mis-TÉIK","Cometí un error."],
  ["Can you do me a favor?","kan iu du mi a FÉI-ver","¿Me haces un favor?"],
  ["I have to make a decision.","ai JÁF-tu méik a di-SÍ-shon","Tengo que tomar una decisión."],
  ["Did you do your homework?","did iu du iur JÓUM-uerk","¿Hiciste tu tarea?"],
  ["We watched the game last night.","uí uácht de guéim last náit","Vimos el partido anoche."],
  ["Listen to me, please.","LÍ-sen tu mi, plíis","Escúchame, por favor."],
  ["Bring your ID tomorrow.","brin iur ai-DÍ tu-MÓ-rou","Trae tu identificación mañana."],
  ["I missed the bus this morning.","ai mist de bas dis MÓR-nin","Perdí el autobús esta mañana."]
 ],
 q:[
  ["I ___ a mistake.",["made","did","done","make did"],"Make a mistake."],
  ["Can you ___ me a favor?",["do","make","give to","say"],"Do a favor."],
  ["I ___ TV every night.",["watch","see","look","listen"],"Tele: watch."],
  ["I ___ the bus this morning.",["missed","lost","losed","forgot"],"Perder el autobús: miss."],
  ["___ to me!",["Listen","Hear","Listen me","Hearing"],"Escuchar con atención: listen to."],
  ["She ___ three languages.",["speaks","talks","says","tells"],"Idiomas: speak."]
 ]},

{t:"Lo que habría pasado: tercer condicional", lv:"B2", st:4,
 g:"Hablar de pasados imaginarios y arrepentimientos.",
 x:[
  ["Cómo se forma", "If + had + participio, would have + participio. Habla de algo que ya no se puede cambiar.",
   [["If I had studied, I would have passed.","Si hubiera estudiado, habría pasado."],["If you had called, I would have helped.","Si hubieras llamado, te habría ayudado."],["If it hadn't rained, we would have gone.","Si no hubiera llovido, habríamos ido."]]],
  ["Should have, could have", "Should have + participio es un arrepentimiento o reproche: I should have called (debí haber llamado). Could have + participio es una oportunidad perdida: I could have won (pude haber ganado). Al hablar suenan «SHÚ-da» y «KÚ-da»."],
  ["Resumen de condicionales", "Real y posible: If it rains, I will stay. Imaginario ahora: If I had money, I would travel. Imaginario en el pasado: If I had known, I would have come."]
 ],
 tip:"Después de if no va would. «If I would have known» está mal; lo correcto es If I had known.",
 v:[["would have","WÚ-dav","habría"],["should have","SHÚ-dav","debí haber"],["could have","KÚ-dav","pude haber"],["known","nóun","sabido"],["passed","past","aprobado"],["regret","ri-GRÉT","arrepentirse"],["chance","chans","oportunidad"],["earlier","ÉR-li-er","más temprano"]],
 s:[
  ["If I had studied, I would have passed.","if ai jad STÁ-did, ai WÚ-dav past","Si hubiera estudiado, habría pasado."],
  ["If you had called, I would have helped you.","if iu jad kold, ai WÚ-dav jelpt iu","Si hubieras llamado, te habría ayudado."],
  ["I should have left earlier.","ai SHÚ-dav left ÉR-li-er","Debí haber salido más temprano."],
  ["You could have told me.","iu KÚ-dav tóuld mi","Me lo pudiste haber dicho."],
  ["If I had known, I would have come.","if ai jad nóun, ai WÚ-dav kam","Si hubiera sabido, habría venido."],
  ["I should not have said that.","ai shud nat jav sed dat","No debí haber dicho eso."],
  ["What would you have done?","uát wud iu jav dan","¿Qué habrías hecho tú?"],
  ["I regret nothing.","ai ri-GRÉT NÁ-zin","No me arrepiento de nada."]
 ],
 q:[
  ["If I ___ studied, I would have passed.",["had","would have","have","did"],"Después de if: had + participio."],
  ["If you had called, I ___ helped.",["would have","had","will have","would"],"Resultado: would have + participio."],
  ["I ___ have called. (debí)",["should","must to","would to","had"],"Arrepentimiento: should have."],
  ["You could have ___ me.",["told","tell","tells","telling"],"Could have + participio."],
  ["If I had known, I would have ___.",["come","came","coming","comes"],"Participio de come: come."],
  ["¿Cuál es correcta?",["If I had known, I would have gone.","If I would have known, I would gone.","If I knew, I would have go.","If I had know, I would went."],"If + had + participio, would have + participio."]
 ]},

{t:"Conectores avanzados: although, however, unless", lv:"B2", st:4,
 g:"Argumentar y escribir con ideas bien conectadas.",
 x:[
  ["Contraste", "Although y even though significan aunque y van seguidos de una frase completa: Although it was raining, we went out. However significa sin embargo y va al inicio de una frase nueva, con coma. Despite e in spite of significan a pesar de y van seguidos de una cosa o de un verbo con -ing: Despite the rain, we went out."],
  ["Causa y resultado", "Para escribir con más nivel:",
   [["because of + cosa","debido a"],["since / as","ya que"],["therefore","por lo tanto"],["as a result","como resultado"],["that is why","por eso"]]],
  ["Otros conectores", "As long as (siempre y cuando). In case (por si acaso). Instead of (en lugar de). Besides (además). Otherwise (de lo contrario). Whereas / while (mientras que). Actually (en realidad). Anyway (en fin, de todos modos)."]
 ],
 tip:"Despite nunca lleva of. Es despite the rain o in spite of the rain, no «despite of».",
 v:[["although","ol-DÓU","aunque"],["however","jau-É-ver","sin embargo"],["despite","dis-PÁIT","a pesar de"],["therefore","DÉR-for","por lo tanto"],["as long as","as long as","siempre y cuando"],["in case","in kéis","por si acaso"],["instead of","in-STÉD ov","en lugar de"],["otherwise","Á-der-uais","de lo contrario"]],
 s:[
  ["Although it was late, we kept working.","ol-DÓU it uás léit, uí kept UÉR-kin","Aunque era tarde, seguimos trabajando."],
  ["I was tired. However, I finished the job.","ai uás TÁI-erd. jau-É-ver, ai FÍ-nisht de yab","Estaba cansado. Sin embargo, terminé el trabajo."],
  ["Despite the rain, we went out.","dis-PÁIT de réin, uí uént áut","A pesar de la lluvia, salimos."],
  ["You can go as long as you come back early.","iu kan góu as long as iu kam bak ÉR-li","Puedes ir siempre y cuando regreses temprano."],
  ["Take an umbrella in case it rains.","téik an am-BRÉ-la in kéis it réins","Llévate un paraguas por si llueve."],
  ["I walked instead of taking the bus.","ai uókt in-STÉD ov TÉI-kin de bas","Caminé en lugar de tomar el autobús."],
  ["Hurry up, otherwise we will be late.","JÉ-ri ap, Á-der-uais uí uíl bi léit","Apúrate, de lo contrario llegaremos tarde."],
  ["That is why I called you.","dat is uái ai kold iu","Por eso te llamé."]
 ],
 q:[
  ["___ it was raining, we went out.",["Although","Despite","However","Because of"],"Aunque + frase completa: although."],
  ["___ the rain, we went out.",["Despite","Although","Despite of","However"],"A pesar de + cosa: despite."],
  ["I was sick. ___, I went to work.",["However","Although","Despite","Unless"],"Sin embargo, al inicio: However."],
  ["Take a jacket ___ it gets cold.",["in case","instead of","despite","therefore"],"Por si acaso: in case."],
  ["I had tea ___ coffee.",["instead of","in case","although","otherwise"],"En lugar de: instead of."],
  ["Hurry, ___ we will miss the bus.",["otherwise","although","despite","as long"],"De lo contrario: otherwise."]
 ]},

{t:"Falsos amigos: palabras que engañan", lv:"B2", st:4,
 g:"Evitar los errores más típicos de quien habla español.",
 x:[
  ["Qué son", "Son palabras que se parecen al español pero significan otra cosa. Causan malentendidos graciosos y a veces vergonzosos. Embarrassed no es embarazada: es avergonzado. Embarazada se dice pregnant."],
  ["Los más peligrosos", "Apréndelos de memoria.",
   [["actually","en realidad (actualmente = currently)"],["embarrassed","avergonzado (embarazada = pregnant)"],["library","biblioteca (librería = bookstore)"],["carpet","alfombra (carpeta = folder)"],["exit","salida (éxito = success)"],["sensible","sensato (sensible = sensitive)"],["assist","ayudar (asistir = attend)"],["realize","darse cuenta (realizar = carry out)"],["constipated","estreñido (constipado = I have a cold)"],["fabric","tela (fábrica = factory)"],["large","grande (largo = long)"],["parents","papás (parientes = relatives)"]]],
  ["Más trampas", "Eventually es al final, con el tiempo (eventualmente = occasionally). Pretend es fingir (pretender = intend). Attend es asistir (atender = help, serve). Support es apoyar (soportar = stand, put up with). Introduce es presentar a alguien (introducir = insert). Molest es abusar: nunca lo uses para molestar; molestar es bother."]
 ],
 tip:"Para decir que tienes pena, di I am embarrassed. Nunca «I am embarrassing», que significa que tú das pena.",
 v:[["actually","ÁK-chu-a-li","en realidad"],["embarrassed","em-BÁ-rast","avergonzado"],["pregnant","PRÉG-nant","embarazada"],["library","LÁI-bre-ri","biblioteca"],["success","sak-SÉS","éxito"],["realize","RÍ-a-lais","darse cuenta"],["attend","a-TÉND","asistir"],["bother","BÁ-der","molestar"]],
 s:[
  ["Actually, I am from Mexico.","ÁK-chu-a-li, ai am fram MÉK-si-kou","En realidad, soy de México."],
  ["I was so embarrassed.","ai uás sóu em-BÁ-rast","Me dio mucha pena."],
  ["My sister is pregnant.","mai SÍS-ter is PRÉG-nant","Mi hermana está embarazada."],
  ["I study at the library.","ai STÁ-di at de LÁI-bre-ri","Estudio en la biblioteca."],
  ["I did not realize it was so late.","ai did nat RÍ-a-lais it uás sóu léit","No me di cuenta de que era tan tarde."],
  ["I can't attend the meeting.","ai kant a-TÉND de MÍ-tin","No puedo asistir a la junta."],
  ["Sorry to bother you.","SÓ-ri tu BÁ-der iu","Perdón por molestarte."],
  ["The party was a great success.","de PÁR-di uás a gréit sak-SÉS","La fiesta fue un gran éxito."]
 ],
 q:[
  ["Embarrassed significa…",["avergonzado","embarazada","embarrado","molesto"],"Embarazada es pregnant."],
  ["Actually significa…",["en realidad","actualmente","activamente","al final"],"Actualmente es currently."],
  ["Library significa…",["biblioteca","librería","libreta","libertad"],"Librería es bookstore."],
  ["«Éxito» se dice…",["success","exit","exito","succeed exit"],"Exit es salida."],
  ["«Perdón por molestarte» se dice…",["Sorry to bother you.","Sorry to molest you.","Sorry to disturb to you.","Sorry for molest."],"Molestar es bother."],
  ["My parents significa…",["mis papás","mis parientes","mis parejas","mis padrinos"],"Parientes es relatives."]
 ]},

{t:"Correos y mensajes formales", lv:"B2", st:4,
 g:"Escribir a un jefe, una escuela o una empresa.",
 x:[
  ["La estructura", "Un correo formal en inglés es corto y directo. Tiene saludo, motivo, detalle, cierre y despedida.",
   [["Dear Mr. Smith,","Estimado Sr. Smith:"],["I am writing to ask about…","Le escribo para preguntar sobre…"],["I would like to request…","Quisiera solicitar…"],["Please let me know if…","Por favor avíseme si…"],["Thank you for your time.","Gracias por su tiempo."],["Best regards,","Saludos cordiales,"]]],
  ["Formal contra informal", "Mismo mensaje, dos niveles:",
   [["I want → I would like","quiero → quisiera"],["Can you → Could you please","puedes → podría por favor"],["Sorry → I apologize","perdón → le ofrezco una disculpa"],["Tell me → Please let me know","dime → hágame saber"],["Thanks → Thank you very much","gracias → muchas gracias"]]],
  ["Mensajes de texto en el trabajo", "Running late, be there in 10 (voy tarde, llego en 10). Can you cover my shift? (¿me cubres el turno?). I'm not feeling well, I can't come in today (no me siento bien, hoy no puedo ir). Got it, thanks (entendido, gracias). On my way (voy en camino)."]
 ],
 tip:"En inglés el saludo lleva coma, no dos puntos: Dear Ana, y la primera línea empieza con mayúscula.",
 v:[["dear","dir","estimado"],["regards","ri-GÁRDS","saludos"],["request","ri-KUÉST","solicitar"],["apologize","a-PÁ-lo-yais","disculparse"],["attached","a-TÁCHT","adjunto"],["available","a-VÉI-la-bol","disponible"],["let me know","let mi nóu","avíseme"],["sincerely","sin-SÍR-li","atentamente"]],
 s:[
  ["I am writing to ask about the job.","ai am RÁI-tin tu ask a-BÁUT de yab","Escribo para preguntar por el empleo."],
  ["I would like to request a day off.","ai wud láik tu ri-KUÉST a déi of","Quisiera solicitar un día libre."],
  ["Please let me know if you need anything.","plíis let mi nóu if iu nid É-ni-zin","Por favor avíseme si necesita algo."],
  ["I apologize for the delay.","ai a-PÁ-lo-yais for de di-LÉI","Le ofrezco una disculpa por la demora."],
  ["My resume is attached.","mai RÉ-su-mei is a-TÁCHT","Adjunto mi currículum."],
  ["I am available on Monday morning.","ai am a-VÉI-la-bol on MÁN-dei MÓR-nin","Estoy disponible el lunes por la mañana."],
  ["Thank you for your time.","zénk iu for iur táim","Gracias por su tiempo."],
  ["I look forward to hearing from you.","ai luk FÓR-uerd tu JÍ-rin fram iu","Quedo en espera de su respuesta."]
 ],
 q:[
  ["¿Cuál es más formal?",["I would like to request a day off.","I want a day off.","Give me a day off.","Day off, please."],"I would like to request es la forma formal."],
  ["I am writing ___ ask about the job.",["to","for","at","because"],"I am writing to + verbo."],
  ["Please let me ___.",["know","to know","knowing","knew"],"Let me know."],
  ["My resume is ___.",["attached","attach","attaching","attachment it"],"Adjunto: attached."],
  ["Una despedida formal es…",["Best regards,","See ya,","Bye bye,","Later,"],"Best regards es formal."],
  ["I look forward to ___ from you.",["hearing","hear","heard","to hear"],"Look forward to + -ing."]
 ]},

{t:"Plática casual y cultura americana", lv:"B2", st:4,
 g:"Iniciar y mantener una conversación con cualquier persona.",
 x:[
  ["Small talk", "En Estados Unidos es normal platicar brevemente con desconocidos: en la fila, en el elevador, con el cajero. No esperan una conversación profunda; es cortesía. Temas seguros: el clima, el fin de semana, deportes, comida. Temas que se evitan con desconocidos: sueldo, edad, religión y política."],
  ["Frases para empezar y seguir", "Con estas te defiendes:",
   [["How is your day going?","¿Cómo va tu día?"],["Any plans for the weekend?","¿Planes para el fin de semana?"],["How was your weekend?","¿Cómo estuvo tu fin de semana?"],["That sounds fun!","¡Suena divertido!"],["Oh, really? Tell me more.","¿En serio? Cuéntame más."],["What about you?","¿Y tú?"]]],
  ["Costumbres que ayudan", "How are you? es un saludo, no una pregunta médica: se contesta Good, you? Se dice please y thank you mucho más que en español. La puntualidad importa: llegar 10 minutos tarde ya es tarde. Y para despedirte sin cortar feo: Well, it was nice talking to you. Take care!"]
 ],
 tip:"A How are you? no contestes con tus problemas. Lo normal es Good, thanks. And you?",
 v:[["weekend","UÍK-end","fin de semana"],["plans","plans","planes"],["fun","fan","divertido"],["busy","BÍ-si","ocupado"],["pretty good","PRÍ-di gud","bastante bien"],["take care","téik ker","cuídate"],["by the way","bai de uéi","por cierto"],["anyway","É-ni-uei","en fin"]],
 s:[
  ["How is your day going?","jáu is iur déi GÓU-in","¿Cómo va tu día?"],
  ["Pretty good, thanks. And you?","PRÍ-di gud, zenks. and iu","Bastante bien, gracias. ¿Y tú?"],
  ["Any plans for the weekend?","É-ni plans for de UÍK-end","¿Planes para el fin de semana?"],
  ["That sounds fun!","dat sáunds fan","¡Suena divertido!"],
  ["How was your weekend?","jáu uás iur UÍK-end","¿Cómo estuvo tu fin de semana?"],
  ["By the way, I like your jacket.","bai de uéi, ai láik iur YÁ-ket","Por cierto, me gusta tu chamarra."],
  ["It was nice talking to you.","it uás náis TÓ-kin tu iu","Fue un gusto platicar contigo."],
  ["Take care!","téik ker","¡Cuídate!"]
 ],
 q:[
  ["How are you? — …",["Good, thanks. And you?","I am 30 years old.","Yes, I am.","I am here."],"Es un saludo: respuesta corta y devuelves la pregunta."],
  ["Un tema seguro con desconocidos es…",["el clima","el sueldo","la religión","la política"],"El clima siempre funciona."],
  ["Any ___ for the weekend?",["plans","plan to","planning","planes"],"Any plans for the weekend?"],
  ["That ___ fun!",["sounds","sound","is sound","sounding"],"That sounds fun!"],
  ["Para despedirte con amabilidad dices…",["Take care!","Go away.","I am finish.","Stop talking."],"Take care: cuídate."],
  ["By the way significa…",["por cierto","por el camino","adiós","de todos modos"],"By the way: por cierto."]
 ]}
]);

/* Orden en que aparecen las unidades en la ruta (los índices del arreglo no cambian para conservar el progreso). */
var ORDER = [0,1,2,3, 4,5,32,6,7,33,8,9,34,10,11,12,13,35,36,37, 14,15,16,17,18,19,38,39,20,40,41,21,42,43, 22,46,23,47,24,25,26,27,44,45,48,49, 28,50,51,29,30,52,31,53,54];

STORIES = STORIES.concat([
["The new uniform", [["My new job has a uniform.","Mi nuevo trabajo tiene uniforme."],["I wear a blue shirt and black pants.","Uso una camisa azul y pantalón negro."],["My shoes are black too, and they are new.","Mis zapatos también son negros, y son nuevos."],["My friend Ana wears a red hat.","Mi amiga Ana usa una gorra roja."],["I like my uniform, but the shirt is too big.","Me gusta mi uniforme, pero la camisa está demasiado grande."]],
 [["¿De qué color es la camisa?",["Azul","Negra","Roja","Blanca"]],["¿Qué usa Ana?",["Una gorra roja","Una camisa azul","Zapatos nuevos","Un vestido"]],["¿Qué problema tiene la camisa?",["Está muy grande","Está vieja","Está rota","Es fea"]]]],
["A gift for Mom", [["Tomorrow is my mother's birthday.","Mañana es el cumpleaños de mi mamá."],["I want to give her a gift.","Quiero darle un regalo."],["My brother called me. I told him my idea.","Mi hermano me llamó. Le conté mi idea."],["He is going to help us.","Él nos va a ayudar."],["We love her very much.","La queremos mucho."]],
 [["¿De quién es el cumpleaños?",["De la mamá","Del hermano","De la hermana","Del papá"]],["¿Quién llamó?",["El hermano","La mamá","Un amigo","El jefe"]],["¿Qué van a darle a la mamá?",["Un regalo","Dinero","Una carta","Comida"]]]],
["Different tastes", [["My wife and I are very different.","Mi esposa y yo somos muy diferentes."],["She loves dancing, but I hate it.","A ella le encanta bailar, pero yo lo odio."],["I like cooking, and she likes eating my food.","A mí me gusta cocinar, y a ella le gusta comer mi comida."],["She prefers tea. I prefer coffee.","Ella prefiere el té. Yo prefiero el café."],["But we both love music.","Pero a los dos nos encanta la música."]],
 [["¿Qué le encanta a la esposa?",["Bailar","Cocinar","El café","Dormir"]],["¿Qué le gusta a él?",["Cocinar","Bailar","El té","Nada"]],["¿Qué les gusta a los dos?",["La música","El café","Bailar","El té"]]]],
["A bad day", [["Today I feel sick.","Hoy me siento enfermo."],["My head hurts and I have a fever.","Me duele la cabeza y tengo fiebre."],["My back hurts too.","También me duele la espalda."],["I need some medicine and a lot of water.","Necesito medicina y mucha agua."],["I am going to stay in bed.","Me voy a quedar en cama."]],
 [["¿Cómo se siente la persona?",["Enferma","Contenta","Con hambre","Enojada"]],["¿Qué le duele?",["La cabeza y la espalda","El estómago","Los pies","La mano"]],["¿Qué va a hacer?",["Quedarse en cama","Ir a trabajar","Salir a correr","Cocinar"]]]],
["Our apartment", [["Our apartment is small but nice.","Nuestro departamento es pequeño pero bonito."],["It has two bedrooms and one bathroom.","Tiene dos recámaras y un baño."],["The kitchen is next to the living room.","La cocina está junto a la sala."],["Every morning I make my bed and do the dishes.","Cada mañana tiendo mi cama y lavo los trastes."],["My son takes out the trash.","Mi hijo saca la basura."]],
 [["¿Cuántas recámaras tiene?",["Dos","Una","Tres","Cuatro"]],["¿Qué está junto a la sala?",["La cocina","El baño","La recámara","El patio"]],["¿Quién saca la basura?",["El hijo","La mamá","El papá","Nadie"]]]],
["Four seasons", [["I live in Chicago.","Vivo en Chicago."],["In winter it is very cold and it snows a lot.","En invierno hace mucho frío y nieva mucho."],["In summer it is hot and sunny.","En verano hace calor y hay sol."],["Today it is windy, so I am wearing a jacket.","Hoy hace viento, así que traigo chamarra."],["I love the fall because the weather is nice.","Me encanta el otoño porque el clima es agradable."]],
 [["¿Cómo es el invierno ahí?",["Muy frío y con nieve","Caluroso","Lluvioso","Agradable"]],["¿Por qué trae chamarra hoy?",["Porque hace viento","Porque nieva","Porque llueve","Porque es de noche"]],["¿Qué estación le encanta?",["El otoño","El verano","El invierno","La primavera"]]]],
["Why I was late", [["I was late for work today because I missed the bus.","Hoy llegué tarde al trabajo porque perdí el autobús."],["I wanted to take a taxi, but I didn't have enough money.","Quería tomar un taxi, pero no tenía suficiente dinero."],["So I walked for thirty minutes.","Así que caminé treinta minutos."],["My boss was angry, but then he understood.","Mi jefe estaba enojado, pero luego entendió."],["Tomorrow I will wake up early or I will be late again.","Mañana me levanto temprano o llego tarde otra vez."]],
 [["Why was he late?",["He missed the bus","He was sick","He woke up late","His car broke"]],["Why didn't he take a taxi?",["He didn't have enough money","There were no taxis","He likes walking","It was close"]],["How long did he walk?",["Thirty minutes","Thirteen minutes","An hour","Ten minutes"]]]],
["Driving lessons", [["My daughter is learning to drive.","Mi hija está aprendiendo a manejar."],["She drives slowly and carefully.","Maneja despacio y con cuidado."],["At first she was too nervous.","Al principio estaba demasiado nerviosa."],["Now she drives very well.","Ahora maneja muy bien."],["She is not old enough to drive alone yet.","Todavía no tiene la edad suficiente para manejar sola."]],
 [["How does she drive?",["Slowly and carefully","Fast","Badly","Angrily"]],["How was she at first?",["Too nervous","Very happy","Very fast","Bored"]],["Can she drive alone?",["Not yet","Yes","Only at night","Only on Sundays"]]]],
["My plans", [["I want to get a better job.","Quiero conseguir un mejor trabajo."],["I need to improve my English first.","Primero necesito mejorar mi inglés."],["I decided to study every night.","Decidí estudiar todas las noches."],["I enjoy learning new words.","Disfruto aprender palabras nuevas."],["I will keep trying until I can speak well.","Voy a seguir intentando hasta hablar bien."]],
 [["What does he want?",["A better job","A new car","A vacation","A bigger house"]],["What did he decide to do?",["Study every night","Quit his job","Move to another city","Stop studying"]],["What does he enjoy?",["Learning new words","Watching TV","Working late","Sleeping"]]]],
["Questions at the gym", [["How often do you come to the gym?","¿Cada cuánto vienes al gimnasio?"],["I come three times a week.","Vengo tres veces por semana."],["How long do you stay? About an hour.","¿Cuánto tiempo te quedas? Como una hora."],["Whose bag is this? It is mine.","¿De quién es esta bolsa? Es mía."],["Which class do you like? I like the morning class.","¿Cuál clase te gusta? Me gusta la de la mañana."]],
 [["How often does he go to the gym?",["Three times a week","Once a week","Every day","Twice a month"]],["How long does he stay?",["About an hour","Three hours","Ten minutes","All day"]],["Which class does he like?",["The morning class","The night class","The afternoon class","None"]]]],
["The long trip", [["Last year I visited my family by bus.","El año pasado visité a mi familia en autobús."],["The trip took twelve hours.","El viaje duró doce horas."],["I bought a round-trip ticket.","Compré un boleto de viaje redondo."],["The bus was delayed, so I got there late.","El autobús se retrasó, así que llegué tarde."],["Next time I am going to travel by plane.","La próxima vez voy a viajar en avión."]],
 [["How did he travel?",["By bus","By plane","By train","By car"]],["How long did the trip take?",["Twelve hours","Two hours","Twenty hours","Ten hours"]],["How will he travel next time?",["By plane","By bus","By train","By car"]]]],
["Saving money", [["I want to buy a car, but I can't afford it yet.","Quiero comprar un carro, pero todavía no me alcanza."],["I earn enough, but I spend too much.","Gano suficiente, pero gasto demasiado."],["So I am going to save one hundred dollars every month.","Así que voy a ahorrar cien dólares cada mes."],["I don't want to borrow money from the bank.","No quiero pedir dinero prestado al banco."],["In two years I will have enough.","En dos años voy a tener suficiente."]],
 [["What does he want to buy?",["A car","A house","A phone","A ticket"]],["What is his problem?",["He spends too much","He doesn't earn money","He lost his job","The car is ugly"]],["How much will he save every month?",["One hundred dollars","One thousand dollars","Ten dollars","Two hundred dollars"]]]],
["My neighbor", [["I have a neighbor who is from Canada.","Tengo un vecino que es de Canadá."],["He is the man who fixed my car last month.","Es el hombre que arregló mi carro el mes pasado."],["The shop where he works is near my house.","El taller donde trabaja está cerca de mi casa."],["The car that he drives is very old.","El carro que maneja es muy viejo."],["He is the kind of person everybody likes.","Es el tipo de persona que le cae bien a todos."]],
 [["Where is the neighbor from?",["Canada","Mexico","Texas","Chicago"]],["What did he fix?",["A car","A house","A phone","A door"]],["What is his car like?",["Very old","Very new","Very fast","Very big"]]]],
["The message", [["My boss called while I was out.","Mi jefe llamó mientras yo no estaba."],["My wife told me that he had called.","Mi esposa me dijo que había llamado."],["He said he needed me on Saturday.","Dijo que me necesitaba el sábado."],["He asked if I could start at seven.","Preguntó si podía empezar a las siete."],["I called him back and told him I would be there.","Le devolví la llamada y le dije que ahí estaría."]],
 [["Who called?",["His boss","His wife","His brother","A friend"]],["When does the boss need him?",["On Saturday","On Sunday","Tomorrow","On Monday"]],["What did he answer?",["He would be there","He couldn't go","He was sick","He would call later"]]]],
["Waiting at the clinic", [["I have been waiting here for two hours.","Llevo dos horas esperando aquí."],["The doctor has been seeing patients all morning.","El doctor ha estado atendiendo pacientes toda la mañana."],["I have not been feeling well lately.","No me he sentido bien últimamente."],["My wife has been telling me to come for weeks.","Mi esposa lleva semanas diciéndome que venga."],["It has been raining since I got here.","Ha estado lloviendo desde que llegué."]],
 [["How long has he been waiting?",["Two hours","Two days","Twenty minutes","All day"]],["Who told him to come?",["His wife","His boss","The doctor","His son"]],["What is the weather like?",["It is raining","It is sunny","It is snowing","It is hot"]]]],
["Too late", [["Yesterday I ran to the bus stop.","Ayer corrí a la parada del autobús."],["When I got there, the bus had already left.","Cuando llegué, el autobús ya se había ido."],["I looked for my phone, but I had left it at home.","Busqué mi teléfono, pero lo había dejado en casa."],["I had never been so late before.","Nunca había llegado tan tarde."],["By the time I got to work, the meeting had finished.","Para cuando llegué al trabajo, la junta había terminado."]],
 [["What had happened when he got to the stop?",["The bus had left","The bus was late","It had started raining","He had fallen"]],["Where was his phone?",["At home","In his pocket","At work","On the bus"]],["What had finished when he got to work?",["The meeting","The day","Lunch","His shift"]]]],
["Two coworkers", [["It is hot today, isn't it?","Hace calor hoy, ¿verdad?"],["Yes, it is. I am so tired. So am I.","Sí. Estoy muy cansado. Yo también."],["I don't like working on Sundays. Me neither.","No me gusta trabajar los domingos. A mí tampoco."],["You are new here, aren't you?","Eres nuevo aquí, ¿verdad?"],["Yes, I started on Monday. I think we will be friends.","Sí, empecé el lunes. Creo que vamos a ser amigos."]],
 [["How is the weather?",["Hot","Cold","Rainy","Windy"]],["What do both of them dislike?",["Working on Sundays","The weather","Their boss","Mondays"]],["When did the new coworker start?",["On Monday","On Sunday","Last year","Today"]]]],
["A busy Saturday", [["On Saturday I did a lot of things.","El sábado hice muchas cosas."],["I did the laundry and made breakfast.","Lavé la ropa e hice el desayuno."],["I made a mistake and missed my bus.","Cometí un error y perdí mi autobús."],["Later I watched a game and listened to music.","Más tarde vi un partido y escuché música."],["My brother brought pizza, and we talked all night.","Mi hermano trajo pizza, y platicamos toda la noche."]],
 [["What did he make?",["Breakfast","Dinner","A cake","The bed"]],["What did he miss?",["His bus","The game","Breakfast","His brother"]],["What did his brother bring?",["Pizza","Music","A game","Laundry"]]]],
["The job I didn't take", [["Five years ago, I got a job offer in another city.","Hace cinco años me ofrecieron trabajo en otra ciudad."],["I didn't take it.","No lo acepté."],["If I had taken it, I would have earned more money.","Si lo hubiera aceptado, habría ganado más dinero."],["But I would not have met my wife.","Pero no habría conocido a mi esposa."],["Maybe I should have gone, but I regret nothing.","Quizá debí haber ido, pero no me arrepiento de nada."]],
 [["What happened five years ago?",["He got a job offer","He got married","He moved","He lost his job"]],["What would have happened if he had taken it?",["He would have earned more","He would have been sad","He would have lost money","Nothing"]],["Does he regret his decision?",["No","Yes","A little","We don't know"]]]],
["Moving to a new city", [["Although moving was hard, it was a good decision.","Aunque mudarse fue difícil, fue una buena decisión."],["Despite the cold weather, I like this city.","A pesar del frío, me gusta esta ciudad."],["The rent is high. However, the pay is better.","La renta es alta. Sin embargo, el sueldo es mejor."],["I take the bus instead of driving.","Tomo el autobús en lugar de manejar."],["I will stay as long as I have a job.","Me quedo siempre y cuando tenga trabajo."]],
 [["Was moving easy?",["No, it was hard","Yes, very easy","It was fun","We don't know"]],["What is bad about the city?",["The cold and the rent","The people","The food","The jobs"]],["How does he get around?",["By bus","By car","On foot","By train"]]]],
["An embarrassing mistake", [["When I was new here, I made a funny mistake.","Cuando era nuevo aquí, cometí un error chistoso."],["I told my boss I was embarrassed, but I said the wrong word.","Le dije a mi jefe que tenía pena, pero usé la palabra equivocada."],["Actually, I said I was pregnant!","En realidad, ¡dije que estaba embarazado!"],["Everybody laughed, and then I realized my mistake.","Todos se rieron, y entonces me di cuenta de mi error."],["Now I never forget that word.","Ahora nunca olvido esa palabra."]],
 [["Who did he talk to?",["His boss","His wife","A customer","A doctor"]],["What did he say by mistake?",["That he was pregnant","That he was sick","That he was late","That he was hungry"]],["What did everybody do?",["They laughed","They cried","They left","They got angry"]]]],
["An email to the manager", [["Dear Ms. Brown,","Estimada Sra. Brown:"],["I am writing to request a day off next Friday.","Le escribo para solicitar un día libre el próximo viernes."],["I have a medical appointment in the morning.","Tengo una cita médica por la mañana."],["I can work on Saturday instead, if you need me.","Puedo trabajar el sábado a cambio, si me necesita."],["Thank you for your time. Best regards, Luis.","Gracias por su tiempo. Saludos cordiales, Luis."]],
 [["What does Luis request?",["A day off","A raise","A new job","A meeting"]],["Why does he need it?",["He has a medical appointment","He is traveling","He is tired","It is his birthday"]],["What does he offer?",["To work on Saturday","To work at night","To pay for it","Nothing"]]]],
["In the elevator", [["Hi! How is your day going?","¡Hola! ¿Cómo va tu día?"],["Pretty good, thanks. Busy, but good. And you?","Bastante bien, gracias. Ocupado, pero bien. ¿Y tú?"],["Not bad. Any plans for the weekend?","Nada mal. ¿Planes para el fin de semana?"],["I am going to a barbecue with my family. That sounds fun!","Voy a una carne asada con mi familia. ¡Suena divertido!"],["Well, this is my floor. Take care!","Bueno, este es mi piso. ¡Cuídate!"]],
 [["How is his day?",["Busy but good","Terrible","Boring","Very slow"]],["What are his weekend plans?",["A barbecue with his family","Work","A trip","Nothing"]],["How does the conversation end?",["Take care!","Good night.","See you never.","Hello!"]]]]
]);

DIALOGS = DIALOGS.concat([
{t:"En el aeropuerto", lv:"A2", g:"viajes", intro:"Llegas al mostrador de la aerolínea para documentar.",
 turns:[
  ["Good morning. Where are you flying today?","Buenos días. ¿A dónde vuela hoy?",["I am flying to Dallas.","I fly yesterday.","I am a flight."],"Presente continuo para el plan de hoy: I am flying to…"],
  ["Can I see your passport, please?","¿Me permite su pasaporte?",["Sure. Here you go.","Yes, I can see.","No, it is mine."],"Here you go: aquí tiene."],
  ["Are you checking any bags?","¿Va a documentar maletas?",["Yes, just one.","Yes, I am bag.","No, I don't check."],"Just one: solo una."],
  ["Would you like a window or an aisle seat?","¿Quiere ventana o pasillo?",["A window seat, please.","Yes, I would.","I like seat."],"Te dan a escoger: contesta con una de las dos."],
  ["Here is your boarding pass. Gate twelve.","Aquí está su pase de abordar. Puerta doce.",["Thank you. What time does boarding start?","Thank you. I am gate.","Where is my pass?"],"Boarding es el abordaje."]
 ]},
{t:"En el banco", lv:"A2", g:"vida", intro:"Quieres abrir una cuenta de banco.",
 turns:[
  ["Hello. How can I help you today?","Hola. ¿En qué le puedo ayudar hoy?",["I would like to open an account.","I want open account me.","I am an account."],"I would like to open an account."],
  ["Checking or savings?","¿De cheques o de ahorro?",["A checking account, please.","Yes, please.","I am checking."],"Checking es la cuenta de uso diario; savings es la de ahorro."],
  ["Do you have two forms of ID?","¿Tiene dos identificaciones?",["Yes, here they are.","Yes, I am.","Two forms I has."],"Here they are: aquí están."],
  ["Please fill out this form and sign here.","Por favor llene este formulario y firme aquí.",["Okay. Is there a monthly fee?","Okay. I fill the sign.","No, thank you."],"Monthly fee: comisión mensual."],
  ["No, there is no fee. Your card will arrive in a week.","No, no hay comisión. Su tarjeta llega en una semana.",["Perfect. Thank you for your help.","Perfect. I arrive in a week.","You are welcome."],"Agradeces la ayuda."]
 ]},
{t:"Rentar un departamento", lv:"B1", g:"vida", intro:"Llamas por un anuncio de un departamento en renta.",
 turns:[
  ["Hello, this is Karen.","Hola, habla Karen.",["Hi, I am calling about the apartment for rent.","Hi, I am the apartment.","Give me the apartment."],"I am calling about…: llamo por…"],
  ["Sure. It is a two-bedroom for nine hundred a month.","Claro. Es de dos recámaras, novecientos al mes.",["Are utilities included?","Are you included?","How much is the utilities are?"],"Utilities son los servicios: luz, agua, gas."],
  ["Water is included. Electricity is not.","El agua está incluida. La luz no.",["I see. Is there a deposit?","I see the water.","I don't have electricity."],"Deposit es el depósito."],
  ["Yes, one month of rent. Would you like to see it?","Sí, un mes de renta. ¿Le gustaría verlo?",["Yes, I would. Is tomorrow at five okay?","Yes, I like.","I would see yesterday."],"Would you like…? — Yes, I would."],
  ["Tomorrow at five works. See you then.","Mañana a las cinco está bien. Nos vemos.",["Great. See you tomorrow.","Great. I work at five.","See you yesterday."],"Confirmas y te despides."]
 ]},
{t:"Avisar que no puedes ir a trabajar", lv:"B1", g:"trabajo", intro:"Te sientes mal y llamas a tu supervisor.",
 turns:[
  ["Hello, this is Mark.","Hola, habla Mark.",["Hi Mark, it is Alex. I am not feeling well today.","Hi Mark. I no go.","Hello, I am Mark."],"Te identificas y explicas: I am not feeling well."],
  ["Oh no. What is wrong?","Uy. ¿Qué tienes?",["I have a fever and a bad cough.","I am wrong.","I have wrong."],"Describes los síntomas con I have…"],
  ["I am sorry to hear that. Can you come in at all?","Qué pena. ¿Puedes venir aunque sea un rato?",["I don't think so. I should stay home.","Yes, I can't.","I come in at all."],"I don't think so: creo que no."],
  ["Okay. Can someone cover your shift?","Está bien. ¿Alguien puede cubrir tu turno?",["I already asked Maria, and she said yes.","Yes, I cover.","Maria is my shift."],"Cover a shift: cubrir un turno."],
  ["Great. Get some rest and feel better.","Muy bien. Descansa y que te mejores.",["Thank you. I will be back tomorrow.","Thank you. I feel better yesterday.","You too."],"Agradeces y dices cuándo regresas."]
 ]},
{t:"Hablar con la maestra", lv:"B1", g:"vida", intro:"Tienes una junta con la maestra de tu hijo.",
 turns:[
  ["Thank you for coming. I am Ms. Davis.","Gracias por venir. Soy la maestra Davis.",["Nice to meet you. I am Leo's father.","Nice to meet you. I am Leo.","I am coming."],"Te presentas: I am Leo's father (o mother)."],
  ["Leo is a good student, but he talks a lot in class.","Leo es buen alumno, pero platica mucho en clase.",["I see. I will talk to him about it.","I see him talk.","Yes, I talk a lot."],"I will talk to him: voy a hablar con él."],
  ["He also needs to read more at home.","También necesita leer más en casa.",["How long should he read every day?","How long is he?","He needs reading me."],"Pides un dato concreto con How long should…?"],
  ["About twenty minutes. Does he have a quiet place to study?","Unos veinte minutos. ¿Tiene un lugar tranquilo para estudiar?",["Yes, he studies in the kitchen after dinner.","Yes, he is quiet place.","No, he doesn't study quiet."],"Describes su rutina en presente simple."],
  ["Wonderful. Do you have any questions?","Excelente. ¿Tiene alguna pregunta?",["Yes. How can I help him with math?","No, I am questions.","Yes, I have him."],"How can I help him with…?"]
 ]},
{t:"Quejarse con amabilidad", lv:"B2", g:"viajes", intro:"Tu habitación de hotel tiene un problema.",
 turns:[
  ["Front desk. How may I help you?","Recepción. ¿En qué le puedo ayudar?",["Hi, I am in room 204. The air conditioning is not working.","Hi, room 204 is bad, fix now.","I am the air conditioning."],"Dices quién eres y el problema, sin exigir."],
  ["I apologize for that. Have you tried the remote?","Una disculpa. ¿Ya intentó con el control?",["Yes, I have, but nothing happens.","Yes, I tried tomorrow.","No, I am not remote."],"Have you tried…? — Yes, I have."],
  ["I can send someone in an hour.","Puedo mandar a alguien en una hora.",["Would it be possible to change rooms instead?","I want other room now.","An hour is sixty."],"Would it be possible to…? es la forma más cortés de pedir."],
  ["Let me check. Yes, room 310 is available.","Déjeme revisar. Sí, la 310 está disponible.",["That would be great. Thank you.","That is great would.","I am available."],"That would be great: sería excelente."],
  ["Someone will bring the new key right away.","Enseguida le llevan la llave nueva.",["I really appreciate your help.","I appreciate you really help me.","You are welcome."],"I appreciate your help: le agradezco su ayuda."]
 ]}
]);

PHRASES = PHRASES.concat([
  ["En el trabajo", [["I am running late.","Voy tarde."],["Can you show me how to do it?","¿Me enseña cómo hacerlo?"],["I am done.","Ya terminé."],["What should I do next?","¿Qué hago ahora?"],["Can I take my break now?","¿Puedo tomar mi descanso ahora?"],["I will take care of it.","Yo me encargo."]]],
  ["Aeropuerto y hotel", [["Where is the check-in counter?","¿Dónde está el mostrador para documentar?"],["I have a reservation under Lopez.","Tengo una reservación a nombre de López."],["What time is breakfast?","¿A qué hora es el desayuno?"],["Can I have a late check-out?","¿Puedo salir más tarde?"],["My flight was canceled.","Cancelaron mi vuelo."],["Where can I get a taxi?","¿Dónde puedo tomar un taxi?"]]],
  ["Banco y trámites", [["I would like to open an account.","Quisiera abrir una cuenta."],["I need to send money to Mexico.","Necesito enviar dinero a México."],["What is the exchange rate?","¿Cuál es el tipo de cambio?"],["Where do I sign?","¿Dónde firmo?"],["I lost my card.","Perdí mi tarjeta."],["Can I speak to someone in Spanish?","¿Puedo hablar con alguien en español?"]]],
  ["Escuela de los hijos", [["My son is sick today.","Mi hijo está enfermo hoy."],["What time does school start?","¿A qué hora empieza la escuela?"],["How is my daughter doing in class?","¿Cómo va mi hija en clase?"],["Does he have homework?","¿Tiene tarea?"],["I need to pick up my son early.","Necesito recoger a mi hijo temprano."],["Is there a bus?","¿Hay autobús?"]]],
  ["Casa y renta", [["The heater is not working.","El calentador no funciona."],["There is a leak in the kitchen.","Hay una fuga en la cocina."],["When is the rent due?","¿Cuándo se paga la renta?"],["Is the deposit refundable?","¿El depósito es reembolsable?"],["I locked myself out.","Me quedé afuera sin llaves."],["Can you fix it this week?","¿Lo puede arreglar esta semana?"]]],
  ["Sentimientos y apoyo", [["I am so happy for you.","Me alegro mucho por ti."],["I am sorry for your loss.","Lamento tu pérdida."],["Don't worry about it.","No te preocupes."],["I am proud of you.","Estoy orgulloso de ti."],["I miss you.","Te extraño."],["Everything will be okay.","Todo va a estar bien."]]]
]);

/* Resumen de gramática para la Guía: [título, [[forma, ejemplo]...]] */
var GRAMMAR = [
  ["Presente", [["Simple: rutinas","I work every day. / She works."],["Continuo: ahora","I am working now."],["Negación","I don't work. / She doesn't work."],["Pregunta","Do you work? / Does she work?"]]],
  ["Pasado", [["Simple: terminado","I worked yesterday. / I went."],["Continuo: estaba pasando","I was working when you called."],["Negación","I didn't work."],["Pregunta","Did you work?"],["Costumbre pasada","I used to work there."]]],
  ["Perfectos", [["Experiencia o sigue hoy","I have worked here for two years."],["Llevo tiempo haciéndolo","I have been working all day."],["Antes de otro pasado","I had worked there before."]]],
  ["Futuro", [["Plan decidido","I am going to work tomorrow."],["Decisión del momento, promesa","I will help you."],["Cita ya fijada","I am working on Saturday."]]],
  ["Condicionales", [["Posible","If it rains, I will stay."],["Imaginario ahora","If I had money, I would travel."],["Imaginario en el pasado","If I had known, I would have come."]]],
  ["Ayudantes que no cambian", [["Poder","I can help."],["Consejo","You should rest."],["Obligación","I have to go. / You must stop."],["Posibilidad","It might rain."],["Cortesía","Could you help me? / I would like a coffee."]]]
];
var CALENDAR = [
  ["Meses", [["January · February · March","enero · febrero · marzo"],["April · May · June","abril · mayo · junio"],["July · August · September","julio · agosto · septiembre"],["October · November · December","octubre · noviembre · diciembre"]]],
  ["Días", [["Monday · Tuesday · Wednesday","lunes · martes · miércoles"],["Thursday · Friday","jueves · viernes"],["Saturday · Sunday","sábado · domingo"]]],
  ["Ordinales para fechas", [["first · second · third","primero · segundo · tercero"],["fourth · fifth · sixth","cuarto · quinto · sexto"],["tenth · twentieth · thirtieth","décimo · vigésimo · trigésimo"]]]
];
