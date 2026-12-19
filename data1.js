/* Contenido del curso, parte 1: etapas 1 y 2 (A0 y A1).
   Unidad: {t título, lv nivel, st etapa, g meta, x explicación [título, texto, tabla?], tip error común,
   v vocabulario [en, pronunciación, es], s oraciones [en, pronunciación, es],
   q preguntas [texto, opciones (la primera es la correcta), por qué]} */
var STAGES = [
  "Etapa 1 · Desde cero",
  "Etapa 2 · Básico (A1)",
  "Etapa 3 · Elemental (A2)",
  "Etapa 4 · Intermedio (B1)",
  "Etapa 5 · Avanzado y hablar natural (B2)"
];

var UNITS = [
{t:"El alfabeto y deletrear", lv:"A0", st:0,
 g:"Decir las letras en inglés y deletrear tu nombre.",
 x:[
  ["Las letras tienen otro nombre", "En inglés se usan las mismas letras que en español (menos la ñ), pero cada letra se llama distinto. Esto importa porque en Estados Unidos te van a pedir que deletrees tu nombre, tu correo o tu calle. Lee la tabla en voz alta, despacio.",
   [["A · B · C · D","ei · bi · si · di"],["E · F · G · H","i · ef · yi · eich"],["I · J · K · L","ai · yei · kei · el"],["M · N · O · P","em · en · ou · pi"],["Q · R · S · T","kiu · ar · es · ti"],["U · V · W","iu · vi · DÁ-bel-iu"],["X · Y · Z","eks · uái · zi"]]],
  ["Las tres letras tramposas", "La letra A se llama «ei». La letra E se llama «i». La letra I se llama «ai». Casi todos los hispanohablantes las confunden al principio. Truco: di «ei, i, ai» diez veces seguidas hasta que salga sin pensar."],
  ["Cómo deletrear", "Para pedir que alguien deletree se dice: How do you spell it? Para contestar, solo dices las letras una por una. Ejemplo: Ana se deletrea «ei, en, ei»."]
 ],
 tip:"No digas la letra E como en español. En inglés la E suena «i», y la I suena «ai».",
 v:[["hello","je-LÓU","hola"],["yes","yes","sí"],["no","nóu","no"],["please","plíis","por favor"],["thank you","zénk iu","gracias"],["name","néim","nombre"],["letter","LÉ-ter","letra"],["spell","spel","deletrear"]],
 s:[
  ["What is your name?","uát is iur néim","¿Cuál es tu nombre?"],
  ["My name is Ana.","mai néim is Á-na","Mi nombre es Ana."],
  ["How do you spell it?","jáu du iu spel it","¿Cómo se deletrea?"],
  ["Can you repeat that, please?","kan iu ri-PÍT dat, plíis","¿Puedes repetir eso, por favor?"],
  ["Thank you very much.","zénk iu VÉ-ri mach","Muchas gracias."],
  ["You are welcome.","iu ar UÉL-kam","De nada."],
  ["My last name is Lopez.","mai last néim is LÓU-pez","Mi apellido es López."],
  ["Yes, that is correct.","yes, dat is ko-RÉKT","Sí, eso es correcto."]
 ],
 q:[
  ["La letra A en inglés se llama…",["ei","a","ai","i"],"A se dice «ei». Piensa en la palabra name (néim)."],
  ["La letra E en inglés se llama…",["i","e","ei","ai"],"E se dice «i», como en la palabra me (mi)."],
  ["La letra I en inglés se llama…",["ai","i","ei","e"],"I se dice «ai», igual que la palabra I (yo)."],
  ["How do you ___ your name?",["spell","letter","say you","name"],"Spell significa deletrear."],
  ["Thank you. — You are ___.",["welcome","please","thanks","hello"],"You are welcome significa de nada."],
  ["¿Cómo se dice «por favor»?",["please","thanks","sorry","yes"],"Please es por favor."]
 ]},

{t:"Saludos y despedidas", lv:"A0", st:0,
 g:"Saludar, preguntar cómo está alguien y despedirte.",
 x:[
  ["Saludar según la hora", "Hello y hi sirven a cualquier hora. Hi es más informal y es el saludo más usado en Estados Unidos. También puedes saludar según la hora del día.",
   [["Good morning","Buenos días (hasta mediodía)"],["Good afternoon","Buenas tardes"],["Good evening","Buenas noches (al llegar)"],["Good night","Buenas noches (al irte a dormir)"]]],
  ["¿Cómo estás?", "La pregunta es How are you? La respuesta normal es corta: I'm fine, thank you. o I'm good. En Estados Unidos casi siempre devuelven la pregunta con And you? (¿y tú?)."],
  ["Despedirte", "Bye es la despedida más común. See you later significa nos vemos luego. Have a nice day significa que tengas buen día; lo vas a oír en todas las tiendas."]
 ],
 tip:"Good night solo se usa para despedirte de noche. Para saludar de noche se dice Good evening.",
 v:[["hi","jái","hola (informal)"],["good morning","gud MÓR-nin","buenos días"],["good night","gud náit","buenas noches (despedida)"],["fine","fáin","bien"],["bye","bái","adiós"],["later","LÉI-ter","más tarde"],["nice","náis","agradable"],["sorry","SÓ-ri","perdón"]],
 s:[
  ["Good morning! How are you?","gud MÓR-nin, jáu ar iu","¡Buenos días! ¿Cómo estás?"],
  ["I am fine, thank you.","ai am fáin, zénk iu","Estoy bien, gracias."],
  ["And you?","and iu","¿Y tú?"],
  ["Nice to meet you.","náis tu mit iu","Mucho gusto."],
  ["Nice to meet you too.","náis tu mit iu tu","Mucho gusto también."],
  ["See you later.","si iu LÉI-ter","Nos vemos luego."],
  ["Have a nice day.","jav a náis déi","Que tengas buen día."],
  ["See you tomorrow.","si iu tu-MÓ-rou","Nos vemos mañana."]
 ],
 q:[
  ["How are you? — I'm ___, thank you.",["fine","name","hello","bye"],"I'm fine significa estoy bien."],
  ["Son las 9 de la mañana. Saludas con…",["Good morning","Good night","Good evening","Goodbye"],"Morning es la mañana."],
  ["Te vas a dormir. Dices…",["Good night","Good morning","Good afternoon","Hello"],"Good night es solo para despedirse de noche."],
  ["Nice to ___ you.",["meet","fine","name","are"],"Nice to meet you significa mucho gusto."],
  ["See you ___.",["later","hello","fine","nice"],"See you later significa nos vemos luego."],
  ["¿Cuál es una despedida?",["Bye","Hi","Hello","Good morning"],"Bye significa adiós."]
 ]},

{t:"Presentarte: el verbo to be", lv:"A1", st:0,
 g:"Decir quién eres, de dónde eres y cómo estás.",
 x:[
  ["Un solo verbo para ser y estar", "En español hay dos verbos: ser y estar. En inglés es uno solo: to be. Tiene tres formas en presente: am, is y are. Cuál usar depende de quién hablas.",
   [["I am","yo soy / yo estoy"],["you are","tú eres / tú estás"],["he is","él es / él está"],["she is","ella es / ella está"],["it is","eso es / eso está (cosas y animales)"],["we are","nosotros somos / estamos"],["they are","ellos son / están"]]],
  ["Formas cortas", "Al hablar, los estadounidenses casi siempre pegan las palabras. Estas formas cortas se llaman contracciones y significan exactamente lo mismo.",
   [["I am → I'm","áim"],["you are → you're","iur"],["he is → he's","jis"],["she is → she's","shis"],["it is → it's","its"],["we are → we're","uír"],["they are → they're","der"]]],
  ["Decir que no y preguntar", "Para decir que no, agrega not después del verbo: I am not tired (no estoy cansado). Para preguntar, pon el verbo primero: You are ready → Are you ready? En inglés siempre hay que decir el sujeto: se dice I am Ana, nunca solo Am Ana."]
 ],
 tip:"En inglés el sujeto nunca se omite. «Es bonito» se dice It is nice, no «Is nice».",
 v:[["I","ái","yo"],["you","iu","tú / usted / ustedes"],["he","ji","él"],["she","shi","ella"],["we","uí","nosotros"],["they","déi","ellos / ellas"],["from","fram","de (origen)"],["tired","TÁI-erd","cansado"]],
 s:[
  ["I am from Mexico.","ai am fram MÉK-si-kou","Soy de México."],
  ["She is my teacher.","shi is mai TÍ-cher","Ella es mi maestra."],
  ["We are friends.","uí ar frends","Somos amigos."],
  ["They are at home.","déi ar at jóum","Ellos están en casa."],
  ["I am not tired.","ai am nat TÁI-erd","No estoy cansado."],
  ["Are you ready?","ar iu RÉ-di","¿Estás listo?"],
  ["He is not here.","ji is nat jir","Él no está aquí."],
  ["It is very good.","it is VÉ-ri gud","Está muy bueno."],
  ["Where are you from?","uér ar iu fram","¿De dónde eres?"]
 ],
 q:[
  ["I ___ a student.",["am","is","are","be"],"Con I siempre va am."],
  ["She ___ from Mexico.",["is","am","are","be"],"Con he, she, it va is."],
  ["We ___ friends.",["are","is","am","be"],"Con you, we, they va are."],
  ["___ you tired?",["Are","Is","Am","Do"],"En pregunta el verbo va primero: Are you…?"],
  ["He ___ here. (negativo)",["is not","not is","no is","are not"],"Not va después del verbo: is not."],
  ["«Es bonito» se dice…",["It is nice.","Is nice.","Nice is.","It nice."],"El sujeto it es obligatorio en inglés."]
 ]},

{t:"Números y edad", lv:"A1", st:0,
 g:"Contar, decir tu edad, tu teléfono y entender precios.",
 x:[
  ["Del 1 al 12", "Estos doce números se memorizan. Repítelos en voz alta.",
   [["1 one · 2 two · 3 three","uán · tu · zri"],["4 four · 5 five · 6 six","for · fáiv · siks"],["7 seven · 8 eight · 9 nine","SÉ-ven · éit · náin"],["10 ten · 11 eleven · 12 twelve","ten · i-LÉ-ven · tuélv"]]],
  ["Del 13 al 100", "Del 13 al 19 terminan en -teen, con la fuerza al final: thirTEEN. Las decenas terminan en -ty, con la fuerza al principio: THIRty. Esa diferencia de fuerza es la que distingue 13 de 30.",
   [["13 thirteen · 30 thirty","zer-TÍN · ZÉR-ti"],["14 fourteen · 40 forty","for-TÍN · FÓR-ti"],["15 fifteen · 50 fifty","fif-TÍN · FÍF-ti"],["20 twenty · 25 twenty-five","TUÉN-ti · tuén-ti-FÁIV"],["100 one hundred","uán JÁN-dred"],["1,000 one thousand","uán ZÁU-sand"]]],
  ["La edad se dice con to be", "En español tienes años. En inglés eres años: I am twenty years old. Nunca se dice I have twenty years. Para preguntar: How old are you?"]
 ],
 tip:"No digas «I have 20 years». Lo correcto es I am 20 years old.",
 v:[["one","uán","uno"],["three","zri","tres"],["eight","éit","ocho"],["twelve","tuélv","doce"],["twenty","TUÉN-ti","veinte"],["hundred","JÁN-dred","cien"],["years old","yirs óuld","años de edad"],["how old","jáu óuld","qué edad"]],
 s:[
  ["How old are you?","jáu óuld ar iu","¿Cuántos años tienes?"],
  ["I am thirty years old.","ai am ZÉR-ti yirs óuld","Tengo treinta años."],
  ["My son is five years old.","mai san is fáiv yirs óuld","Mi hijo tiene cinco años."],
  ["I have two brothers.","ai jav tu BRÁ-ders","Tengo dos hermanos."],
  ["It is ten dollars.","it is ten DÁ-lers","Son diez dólares."],
  ["What is your phone number?","uát is iur fóun NÁM-ber","¿Cuál es tu número de teléfono?"],
  ["There are twelve eggs.","der ar tuélv egs","Hay doce huevos."],
  ["She is twenty-one years old.","shi is tuén-ti-UÁN yirs óuld","Ella tiene veintiún años."]
 ],
 q:[
  ["I ___ twenty years old.",["am","have","has","do"],"La edad se dice con to be: I am."],
  ["¿Cómo se escribe 15?",["fifteen","fifty","five","fiveteen"],"Fifteen es 15; fifty es 50."],
  ["¿Cómo se escribe 40?",["forty","fourteen","fourty","four"],"Forty es 40 y se escribe sin u."],
  ["How ___ are you?",["old","years","many","age"],"How old are you? pregunta la edad."],
  ["¿Cómo se escribe 22?",["twenty-two","two-twenty","twelve-two","twenty two's"],"Decena, guion, unidad: twenty-two."],
  ["¿Qué número es eight?",["8","18","80","3"],"Eight es 8."]
 ]},

{t:"A, an, the y los plurales", lv:"A1", st:1,
 g:"Usar un, una, el, la, los, las y hablar de varias cosas.",
 x:[
  ["A y an: un, una", "A y an significan un o una. Se usa a antes de un sonido de consonante: a car, a house. Se usa an antes de un sonido de vocal: an apple, an hour (la h de hour no suena). En inglés las cosas no tienen género: a sirve para masculino y femenino."],
  ["The: el, la, los, las", "The es una sola palabra para el, la, los y las. Se usa cuando los dos saben de qué cosa se habla: the car (el carro que ya conocemos). Para hablar en general no se usa the: I like coffee (me gusta el café)."],
  ["Plurales", "Para hablar de varias cosas casi siempre agregas -s. Algunas palabras cambian por completo y hay que memorizarlas.",
   [["car → cars","carro → carros"],["box → boxes","caja → cajas (termina en x, s, ch, sh)"],["city → cities","ciudad → ciudades"],["man → men","hombre → hombres"],["woman → women","mujer → mujeres (suena UÍ-men)"],["child → children","niño → niños"],["person → people","persona → gente"]]]
 ],
 tip:"Las profesiones llevan a o an: I am a teacher. No digas «I am teacher».",
 v:[["car","kar","carro"],["house","jáus","casa"],["apple","Á-pol","manzana"],["book","buk","libro"],["man","man","hombre"],["woman","UÚ-man","mujer"],["child","cháild","niño"],["people","PÍ-pol","gente"]],
 s:[
  ["I have a car.","ai jav a kar","Tengo un carro."],
  ["She eats an apple.","shi its an Á-pol","Ella come una manzana."],
  ["The house is big.","de jáus is big","La casa es grande."],
  ["I am a driver.","ai am a DRÁI-ver","Soy chofer."],
  ["The children are at school.","de CHÍL-dren ar at skul","Los niños están en la escuela."],
  ["I like coffee.","ai láik KÓ-fi","Me gusta el café."],
  ["There are two boxes.","der ar tu BÓK-ses","Hay dos cajas."],
  ["Those people are nice.","dóus PÍ-pol ar náis","Esas personas son amables."]
 ],
 q:[
  ["I have ___ apple.",["an","a","the a","some an"],"Apple empieza con sonido de vocal: an."],
  ["She is ___ doctor.",["a","an","—","one"],"Las profesiones llevan a o an."],
  ["El plural de child es…",["children","childs","childes","childrens"],"Child cambia a children."],
  ["El plural de box es…",["boxes","boxs","boxies","boxen"],"Si termina en x se agrega -es."],
  ["I like ___ music. (en general)",["—","the","a","an"],"Para hablar en general no se usa the."],
  ["One man, two ___.",["men","mans","mens","man"],"Man cambia a men."]
 ]},

{t:"This, that, these, those", lv:"A1", st:1,
 g:"Señalar cosas que están cerca o lejos.",
 x:[
  ["Cerca y lejos", "Estas cuatro palabras sirven para señalar. Depende de dos cosas: si está cerca o lejos, y si es una cosa o varias.",
   [["this (dis)","este, esta: una cosa cerca"],["that (dat)","ese, esa, aquel: una cosa lejos"],["these (díis)","estos, estas: varias cerca"],["those (dóus)","esos, esas, aquellos: varias lejos"]]],
  ["Preguntar qué es algo", "What is this? significa ¿qué es esto? La respuesta empieza con It is: It is a phone. Para varias cosas: What are these? They are keys."],
  ["Preguntar el precio", "How much is this? significa ¿cuánto cuesta esto? Es una de las frases más útiles en una tienda."]
 ],
 tip:"This suena corto (dis) y these suena largo (díis). Alarga la i en these.",
 v:[["this","dis","este / esta"],["that","dat","ese / esa"],["these","díis","estos / estas"],["those","dóus","esos / esas"],["phone","fóun","teléfono"],["key","ki","llave"],["bag","bag","bolsa"],["how much","jáu mach","cuánto"]],
 s:[
  ["What is this?","uát is dis","¿Qué es esto?"],
  ["This is my phone.","dis is mai fóun","Este es mi teléfono."],
  ["That is my car.","dat is mai kar","Ese es mi carro."],
  ["These are my keys.","díis ar mai kis","Estas son mis llaves."],
  ["Those are your bags.","dóus ar iur bags","Esas son tus bolsas."],
  ["How much is this?","jáu mach is dis","¿Cuánto cuesta esto?"],
  ["Is that your house?","is dat iur jáus","¿Esa es tu casa?"],
  ["I want that one.","ai uánt dat uán","Quiero ese."]
 ],
 q:[
  ["___ is my phone. (una cosa, cerca)",["This","These","Those","They"],"Una cosa cerca: this."],
  ["___ are my keys. (varias, cerca)",["These","This","That","It"],"Varias cosas cerca: these."],
  ["___ is my car over there. (una, lejos)",["That","These","Those","This are"],"Una cosa lejos: that."],
  ["___ are your bags over there.",["Those","That","This","It"],"Varias cosas lejos: those."],
  ["How ___ is this?",["much","many","old","are"],"How much pregunta el precio."],
  ["What is this? — ___ a key.",["It is","This are","They is","Is"],"Se responde con It is."]
 ]},

{t:"Familia y posesivos", lv:"A1", st:1,
 g:"Hablar de tu familia y decir de quién es cada cosa.",
 x:[
  ["Mi, tu, su", "Estas palabras van antes de la cosa y nunca cambian aunque sean varias cosas: my car, my cars.",
   [["my (mái)","mi, mis"],["your (iur)","tu, tus, su (de usted)"],["his (jis)","su (de él)"],["her (jer)","su (de ella)"],["our (áur)","nuestro, nuestra"],["their (der)","su (de ellos)"]]],
  ["His o her", "En español su sirve para todo. En inglés debes escoger según el dueño: si el dueño es hombre, his; si es mujer, her. His mother es la mamá de él. Her mother es la mamá de ella."],
  ["El apóstrofo con s", "Para decir de quién es algo se agrega 's al dueño: Maria's car significa el carro de María. My brother's house significa la casa de mi hermano. El dueño va primero."]
 ],
 tip:"No digas «the car of Maria». Lo natural es Maria's car.",
 v:[["mother","MÁ-der","madre"],["father","FÁ-der","padre"],["brother","BRÁ-der","hermano"],["sister","SÍS-ter","hermana"],["son","san","hijo"],["daughter","DÓ-ter","hija"],["husband","JÁS-band","esposo"],["wife","uáif","esposa"]],
 s:[
  ["This is my mother.","dis is mai MÁ-der","Ella es mi mamá."],
  ["His name is Carlos.","jis néim is KÁR-los","Su nombre (de él) es Carlos."],
  ["Her sister is a nurse.","jer SÍS-ter is a ners","Su hermana (de ella) es enfermera."],
  ["Our house is small.","áur jáus is smol","Nuestra casa es pequeña."],
  ["Their children are young.","der CHÍL-dren ar yang","Sus hijos (de ellos) son pequeños."],
  ["This is my brother's car.","dis is mai BRÁ-ders kar","Este es el carro de mi hermano."],
  ["What is your wife's name?","uát is iur uáifs néim","¿Cómo se llama tu esposa?"],
  ["My daughter is ten years old.","mai DÓ-ter is ten yirs óuld","Mi hija tiene diez años."]
 ],
 q:[
  ["Carlos is my brother. ___ wife is Ana.",["His","Her","He","Your"],"El dueño es hombre: his."],
  ["Maria has a son. ___ son is five.",["Her","His","She","Their"],"La dueña es mujer: her."],
  ["We have a dog. ___ dog is big.",["Our","We","Us","Their"],"De nosotros: our."],
  ["«El carro de Ana» se dice…",["Ana's car","The car Ana","Car of Ana's","Ana car's"],"Dueño + 's + cosa."],
  ["They have two kids. ___ kids are nice.",["Their","They","Them","His"],"De ellos: their."],
  ["My mother's brother is my…",["uncle","aunt","cousin","son"],"El hermano de mi mamá es mi tío: uncle."]
 ]},

{t:"Have y has: tener", lv:"A1", st:1,
 g:"Decir lo que tienes y lo que no tienes.",
 x:[
  ["Have o has", "Tener se dice have. Solo con he, she e it cambia a has.",
   [["I have","yo tengo"],["you have","tú tienes"],["he has / she has","él tiene / ella tiene"],["it has","eso tiene"],["we have","nosotros tenemos"],["they have","ellos tienen"]]],
  ["No tener", "Para negar se usa don't have. Con he, she, it se usa doesn't have. Ojo: después de doesn't siempre va have, nunca has.",
   [["I don't have money.","No tengo dinero."],["She doesn't have a car.","Ella no tiene carro."]]],
  ["Preguntar", "Do you have…? significa ¿tienes…? Con he o she: Does she have…? Respuestas cortas: Yes, I do. / No, I don't."]
 ],
 tip:"Hambre, sed, frío y miedo no se dicen con have. Se dice I am hungry, I am thirsty, I am cold.",
 v:[["have","jav","tener"],["has","jas","tiene"],["money","MÁ-ni","dinero"],["job","yab","trabajo, empleo"],["time","táim","tiempo"],["dog","dog","perro"],["question","KUÉS-chon","pregunta"],["hungry","JÁN-gri","hambriento"]],
 s:[
  ["I have a job.","ai jav a yab","Tengo trabajo."],
  ["She has two dogs.","shi jas tu dogs","Ella tiene dos perros."],
  ["We have a problem.","uí jav a PRÁ-blem","Tenemos un problema."],
  ["I don't have time.","ai dóunt jav táim","No tengo tiempo."],
  ["He doesn't have money.","ji DÁ-sent jav MÁ-ni","Él no tiene dinero."],
  ["Do you have children?","du iu jav CHÍL-dren","¿Tienes hijos?"],
  ["I have a question.","ai jav a KUÉS-chon","Tengo una pregunta."],
  ["I am hungry.","ai am JÁN-gri","Tengo hambre."]
 ],
 q:[
  ["She ___ a car.",["has","have","is","haves"],"Con she va has."],
  ["They ___ three kids.",["have","has","are","having"],"Con they va have."],
  ["He doesn't ___ time.",["have","has","had","having"],"Después de doesn't va el verbo base: have."],
  ["___ you have a pen?",["Do","Does","Are","Have"],"Con you la pregunta empieza con Do."],
  ["«Tengo hambre» se dice…",["I am hungry.","I have hungry.","I has hunger.","I do hungry."],"El hambre se dice con to be."],
  ["I ___ have money.",["don't","doesn't","not","am not"],"Con I la negación es don't."]
 ]},

{t:"Presente simple: tu rutina", lv:"A1", st:1,
 g:"Contar lo que haces todos los días.",
 x:[
  ["Para qué sirve", "El presente simple se usa para rutinas, costumbres y cosas que siempre son verdad: I work every day (trabajo todos los días). El verbo se queda igual con I, you, we y they."],
  ["La regla de la s", "Con he, she e it el verbo lleva -s al final. Es el error número uno de quienes aprenden inglés, así que grábatelo: he works, she lives, it rains.",
   [["I work → he works","trabajo → él trabaja"],["I go → she goes","voy → ella va"],["I watch → he watches","veo → él ve (termina en ch, sh, s, x, o: -es)"],["I study → she studies","estudio → ella estudia (consonante + y: -ies)"],["I have → he has","tengo → él tiene"]]],
  ["Palabras de frecuencia", "Always (siempre), usually (normalmente), sometimes (a veces) y never (nunca) van antes del verbo: I always drink coffee. Con to be van después: I am always tired."]
 ],
 tip:"He, she, it: el verbo lleva s. «She work» está mal; lo correcto es She works.",
 v:[["work","uérk","trabajar"],["live","liv","vivir"],["wake up","uéik ap","despertarse"],["eat","it","comer"],["go","góu","ir"],["always","ÓL-ueis","siempre"],["never","NÉ-ver","nunca"],["every day","ÉV-ri déi","todos los días"]],
 s:[
  ["I wake up at six.","ai uéik ap at siks","Me despierto a las seis."],
  ["She works in a store.","shi uérks in a stor","Ella trabaja en una tienda."],
  ["We live in Texas.","uí liv in TÉK-sas","Vivimos en Texas."],
  ["He goes to work by bus.","ji góus tu uérk bai bas","Él va al trabajo en autobús."],
  ["I always drink coffee.","ai ÓL-ueis drink KÓ-fi","Siempre tomo café."],
  ["They never eat meat.","déi NÉ-ver it mit","Ellos nunca comen carne."],
  ["My mother cooks every day.","mai MÁ-der kuks ÉV-ri déi","Mi mamá cocina todos los días."],
  ["He watches TV at night.","ji UÁ-ches ti-VÍ at náit","Él ve televisión en la noche."]
 ],
 q:[
  ["She ___ in a hospital.",["works","work","working","is work"],"Con she el verbo lleva -s."],
  ["They ___ in Chicago.",["live","lives","living","is live"],"Con they el verbo queda igual."],
  ["He ___ to school by bus.",["goes","go","gos","going"],"Go con he: goes."],
  ["I ___ drink coffee. (siempre)",["always","never","every","all"],"Always significa siempre."],
  ["My sister ___ English.",["studies","study","studys","studying"],"Study con she: studies."],
  ["We ___ dinner at seven.",["eat","eats","eating","eates"],"Con we el verbo queda igual."]
 ]},

{t:"Preguntas y negativas: do y does", lv:"A1", st:1,
 g:"Hacer preguntas y decir que no en presente.",
 x:[
  ["Do y does son ayudantes", "Para preguntar o negar en presente necesitas un ayudante: do o does. No se traducen; solo avisan que viene una pregunta o una negación. Does es para he, she, it. Do es para todos los demás."],
  ["Negar", "Sujeto + don't o doesn't + verbo base.",
   [["I don't work on Sundays.","No trabajo los domingos."],["She doesn't speak Spanish.","Ella no habla español."]]],
  ["Preguntar", "Do o does + sujeto + verbo base. Cuando usas does, la s ya está en does, así que el verbo va sin s: Does she work? Para preguntas abiertas, la palabra de pregunta va primero: Where do you live?",
   [["What","qué"],["Where","dónde"],["When","cuándo"],["Who","quién"],["Why","por qué"],["How","cómo"]]]
 ],
 tip:"No digas «She doesn't works». Después de doesn't el verbo va sin s: She doesn't work.",
 v:[["speak","spik","hablar"],["understand","an-der-STÁND","entender"],["want","uánt","querer"],["need","nid","necesitar"],["like","láik","gustar"],["know","nóu","saber, conocer"],["where","uér","dónde"],["what","uát","qué"]],
 s:[
  ["Do you speak English?","du iu spik ÍN-glish","¿Hablas inglés?"],
  ["I don't understand.","ai dóunt an-der-STÁND","No entiendo."],
  ["Where do you live?","uér du iu liv","¿Dónde vives?"],
  ["What do you want?","uát du iu uánt","¿Qué quieres?"],
  ["Does she work here?","das shi uérk jir","¿Ella trabaja aquí?"],
  ["He doesn't like fish.","ji DÁ-sent láik fish","A él no le gusta el pescado."],
  ["I don't know.","ai dóunt nóu","No sé."],
  ["What does this mean?","uát das dis min","¿Qué significa esto?"]
 ],
 q:[
  ["___ you speak English?",["Do","Does","Are","Is"],"Con you se usa Do."],
  ["___ he live here?",["Does","Do","Is","Are"],"Con he se usa Does."],
  ["She doesn't ___ meat.",["eat","eats","eating","ate"],"Después de doesn't va el verbo sin s."],
  ["Where ___ you work?",["do","does","are","is"],"Where + do + you + verbo."],
  ["I ___ understand.",["don't","doesn't","am not","no"],"Con I la negación es don't."],
  ["Do you like pizza? — Yes, I ___.",["do","like","am","does"],"La respuesta corta repite el ayudante: Yes, I do."]
 ]},

{t:"La hora, los días y los meses", lv:"A1", st:1,
 g:"Decir la hora, hacer citas y usar in, on y at.",
 x:[
  ["Decir la hora", "La forma fácil y más usada en Estados Unidos es decir los números: 7:30 es seven thirty. A la hora exacta se dice o'clock: 7:00 es seven o'clock. La mañana es a.m. y la tarde o noche es p.m. Allá casi nunca usan el formato de 24 horas.",
   [["What time is it?","¿Qué hora es?"],["It is three fifteen.","Son las 3:15."],["It is noon.","Es mediodía."]]],
  ["Días y meses", "Los días y los meses siempre se escriben con mayúscula.",
   [["Monday · Tuesday · Wednesday","MÁN-dei · TÚS-dei · UÉNS-dei"],["Thursday · Friday","ZÉRS-dei · FRÁI-dei"],["Saturday · Sunday","SÁ-ter-dei · SÁN-dei"],["January · February · March","YÁ-niu-e-ri · FÉ-biu-e-ri · march"]]],
  ["In, on, at", "At es para horas: at five. On es para días y fechas: on Monday, on May 5th. In es para meses, años y partes del día: in June, in 2026, in the morning. Excepción: at night.",
   [["at","horas: at 8:00, at noon, at night"],["on","días: on Friday, on my birthday"],["in","meses y años: in March, in 2026, in the afternoon"]]]
 ],
 tip:"Wednesday se pronuncia UÉNS-dei. La primera d no suena.",
 v:[["today","tu-DÉI","hoy"],["tomorrow","tu-MÓ-rou","mañana"],["yesterday","YÉS-ter-dei","ayer"],["week","uík","semana"],["month","manz","mes"],["Monday","MÁN-dei","lunes"],["Friday","FRÁI-dei","viernes"],["early","ÉR-li","temprano"]],
 s:[
  ["What time is it?","uát táim is it","¿Qué hora es?"],
  ["It is seven thirty.","it is SÉ-ven ZÉR-ti","Son las siete y media."],
  ["I work on Monday.","ai uérk on MÁN-dei","Trabajo el lunes."],
  ["The store opens at nine.","de stor ÓU-pens at náin","La tienda abre a las nueve."],
  ["My birthday is in March.","mai BÉRZ-dei is in march","Mi cumpleaños es en marzo."],
  ["See you on Friday.","si iu on FRÁI-dei","Nos vemos el viernes."],
  ["I study in the morning.","ai STÁ-di in de MÓR-nin","Estudio en la mañana."],
  ["What day is today?","uát déi is tu-DÉI","¿Qué día es hoy?"]
 ],
 q:[
  ["The class is ___ 8:00.",["at","on","in","to"],"Con horas se usa at."],
  ["I work ___ Saturday.",["on","at","in","the"],"Con días se usa on."],
  ["My birthday is ___ July.",["in","on","at","of"],"Con meses se usa in."],
  ["I sleep ___ night.",["at","in","on","by"],"Excepción: at night."],
  ["El día después de Monday es…",["Tuesday","Thursday","Sunday","Wednesday"],"Monday, Tuesday, Wednesday."],
  ["7:00 se dice…",["seven o'clock","seven hours","the seven","seven clock"],"La hora exacta lleva o'clock."]
 ]},

{t:"Comida: there is, some y any", lv:"A1", st:1,
 g:"Decir lo que hay, pedir comida y hablar de cantidades.",
 x:[
  ["Hay", "Hay se dice de dos formas: there is para una cosa y there are para varias. Negativo: there isn't, there aren't. Pregunta: Is there…? Are there…?",
   [["There is a bank near here.","Hay un banco cerca de aquí."],["There are two bathrooms.","Hay dos baños."],["Is there a problem?","¿Hay algún problema?"]]],
  ["Lo que se cuenta y lo que no", "Hay cosas que se cuentan (one apple, two apples) y cosas que no se cuentan en inglés: water, milk, rice, bread, money. Las que no se cuentan nunca llevan a ni número ni s: se dice some water, no «a water» ni «waters»."],
  ["Some, any, much, many", "Some se usa en frases afirmativas: I have some money. Any se usa en preguntas y negaciones: I don't have any money. How many pregunta por cosas que se cuentan; how much pregunta por las que no.",
   [["How many eggs?","¿Cuántos huevos?"],["How much milk?","¿Cuánta leche?"],["a lot of","mucho, muchos (sirve para todo)"]]]
 ],
 tip:"Money no se cuenta en inglés. Se dice How much money?, nunca «How many money».",
 v:[["water","UÁ-der","agua"],["bread","bred","pan"],["chicken","CHÍ-ken","pollo"],["rice","ráis","arroz"],["milk","milk","leche"],["egg","eg","huevo"],["some","sam","algo de, unos"],["any","É-ni","nada de, algún"]],
 s:[
  ["There is a store near here.","der is a stor nir jir","Hay una tienda cerca de aquí."],
  ["There are three people.","der ar zri PÍ-pol","Hay tres personas."],
  ["I want some water, please.","ai uánt sam UÁ-der, plíis","Quiero agua, por favor."],
  ["We don't have any milk.","uí dóunt jav É-ni milk","No tenemos leche."],
  ["Is there a bathroom here?","is der a BÁZ-rum jir","¿Hay un baño aquí?"],
  ["How many eggs do you want?","jáu MÉ-ni egs du iu uánt","¿Cuántos huevos quieres?"],
  ["How much is the chicken?","jáu mach is de CHÍ-ken","¿Cuánto cuesta el pollo?"],
  ["I eat a lot of rice.","ai it a lat ov ráis","Como mucho arroz."]
 ],
 q:[
  ["There ___ two cars outside.",["are","is","am","have"],"Varias cosas: there are."],
  ["There ___ a problem.",["is","are","have","has"],"Una cosa: there is."],
  ["I don't have ___ money.",["any","some","many","a"],"En negación se usa any."],
  ["How ___ water do you drink?",["much","many","any","lot"],"Water no se cuenta: how much."],
  ["How ___ brothers do you have?",["many","much","some","any"],"Brothers se cuenta: how many."],
  ["I want ___ rice.",["some","a","an","many"],"Rice no se cuenta: some rice."]
 ]},

{t:"Can: poder y saber hacer", lv:"A1", st:1,
 g:"Decir lo que sabes hacer y pedir cosas con educación.",
 x:[
  ["Can no cambia", "Can significa poder o saber hacer algo. Es fácil porque no cambia con nadie: I can, she can, they can. Nunca lleva s y nunca lleva to después: I can swim, no «I can to swim»."],
  ["Negar y preguntar", "El negativo es can't (o cannot). Para preguntar, can va primero: Can you help me?",
   [["I can drive.","Sé manejar."],["I can't swim.","No sé nadar."],["Can you help me?","¿Me puedes ayudar?"],["Yes, I can. / No, I can't.","Sí puedo. / No puedo."]]],
  ["Pedir con educación", "Can I…? sirve para pedir permiso o pedir algo: Can I have a coffee? Could es más formal y más amable: Could you repeat that, please?"]
 ],
 tip:"En inglés americano can suena débil (ken) y can't suena fuerte y con la a abierta (kant). Escucha la diferencia con el botón de audio.",
 v:[["can","kan","poder"],["can't","kant","no poder"],["help","jelp","ayudar"],["drive","dráiv","manejar"],["swim","suím","nadar"],["cook","kuk","cocinar"],["read","rid","leer"],["write","ráit","escribir"]],
 s:[
  ["I can speak a little English.","ai kan spik a LÍ-tol ÍN-glish","Puedo hablar un poco de inglés."],
  ["She can drive a truck.","shi kan dráiv a trak","Ella sabe manejar un camión."],
  ["I can't hear you.","ai kant jir iu","No te escucho."],
  ["Can you help me, please?","kan iu jelp mi, plíis","¿Me puedes ayudar, por favor?"],
  ["Can I have some water?","kan ai jav sam UÁ-der","¿Me das agua?"],
  ["Could you speak slowly?","kud iu spik SLÓU-li","¿Podría hablar despacio?"],
  ["We can't come today.","uí kant kam tu-DÉI","No podemos venir hoy."],
  ["Can you read this?","kan iu rid dis","¿Puedes leer esto?"]
 ],
 q:[
  ["She ___ swim very well.",["can","cans","can to","is can"],"Can nunca lleva s."],
  ["I can ___ a car.",["drive","to drive","drives","driving"],"Después de can va el verbo base, sin to."],
  ["___ you help me?",["Can","Do can","Are","Does"],"En pregunta can va primero."],
  ["I ___ hear you. (no puedo)",["can't","don't can","no can","am not can"],"El negativo es can't."],
  ["¿Cuál es más formal y amable?",["Could you help me?","Help me.","You help me.","Can help?"],"Could es la forma más cortés."],
  ["Can you cook? — No, I ___.",["can't","don't","am not","not"],"La respuesta corta repite can: No, I can't."]
 ]},

{t:"Lugares y direcciones", lv:"A1", st:1,
 g:"Preguntar cómo llegar y entender indicaciones.",
 x:[
  ["Dónde está", "Para preguntar por un lugar: Where is the bank? o, con más educación, Excuse me, where is the bank?",
   [["next to","junto a"],["in front of","enfrente de"],["behind","detrás de"],["between","entre"],["across from","cruzando la calle de"],["near / far","cerca / lejos"]]],
  ["Dar indicaciones", "Las indicaciones se dan con el verbo solo, sin sujeto. A esto se le llama imperativo.",
   [["Go straight.","Siga derecho."],["Turn left.","Dé vuelta a la izquierda."],["Turn right.","Dé vuelta a la derecha."],["Stop at the corner.","Deténgase en la esquina."]]],
  ["In, on, at para lugares", "In es dentro de algo: in the kitchen, in Mexico. On es sobre una superficie: on the table, on Main Street. At es un punto exacto: at the door, at work, at home."]
 ],
 tip:"Se dice at home y at work, sin the. «In the home» no se usa para decir en casa.",
 v:[["street","strit","calle"],["bank","bank","banco"],["store","stor","tienda"],["left","left","izquierda"],["right","ráit","derecha"],["straight","stréit","derecho"],["near","nir","cerca"],["corner","KÓR-ner","esquina"]],
 s:[
  ["Excuse me, where is the bank?","eks-KIÚS mi, uér is de bank","Disculpe, ¿dónde está el banco?"],
  ["Go straight two blocks.","góu stréit tu blaks","Siga derecho dos cuadras."],
  ["Turn left at the corner.","tern left at de KÓR-ner","Dé vuelta a la izquierda en la esquina."],
  ["The store is next to the bank.","de stor is nekst tu de bank","La tienda está junto al banco."],
  ["Is it far from here?","is it far fram jir","¿Está lejos de aquí?"],
  ["It is on Main Street.","it is on méin strit","Está en la calle Main."],
  ["I am at work.","ai am at uérk","Estoy en el trabajo."],
  ["The keys are on the table.","de kis ar on de TÉI-bol","Las llaves están sobre la mesa."]
 ],
 q:[
  ["Turn ___ at the corner. (izquierda)",["left","right","straight","near"],"Left es izquierda."],
  ["The keys are ___ the table.",["on","in","at","to"],"Sobre una superficie: on."],
  ["I am ___ home.",["at","in the","on","to"],"Se dice at home."],
  ["She lives ___ Mexico.",["in","on","at","to"],"Dentro de un país o ciudad: in."],
  ["Go ___. (derecho)",["straight","right","left","street"],"Straight es derecho; right es derecha."],
  ["The bank is ___ to the store.",["next","near","front","between"],"Next to significa junto a."]
 ]}
];
