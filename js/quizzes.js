/* Test final de cada curso: 4 preguntas, se aprueba con 3 aciertos. Solo cuentan para el premio los cursos aprobados. */
window.IkQuizPass=3;
window.IkQuiz={
met:[
 {q:"¿Qué es un token para un modelo de lenguaje?",o:["Un trozo de texto (una palabra o parte de ella) con el que trabaja el modelo","Una contraseña para usar la IA","Una moneda para pagar el servicio"],a:0,e:"Los modelos leen y escriben el texto en trozos llamados tokens."},
 {q:"¿Para qué sirve el prompt del sistema?",o:["Para definir el rol, las reglas y las restricciones que debe seguir la IA","Para reiniciar el ordenador","Para que la IA busque en Google"],a:0,e:"El prompt del sistema fija cómo debe comportarse la IA en toda la conversación."},
 {q:"¿Qué es «few-shot»?",o:["Dar a la IA algunos ejemplos de lo que quieres antes de pedírselo","Hacer pocas preguntas","Usar la IA solo unos minutos"],a:0,e:"Con unos pocos ejemplos, la IA imita el formato y el estilo que buscas."},
 {q:"Si la respuesta no es la que querías, ¿qué suele funcionar mejor?",o:["Refinarla pidiendo cambios concretos en la misma conversación","Borrar todo y repetir exactamente la misma pregunta","Rendirse: la IA no sirve"],a:0,e:"Refinar con instrucciones concretas aprovecha el contexto que ya tiene."}],
cap:[
 {q:"¿Cómo genera texto un modelo de lenguaje?",o:["Predice el siguiente token más probable, una y otra vez","Busca la respuesta exacta en una base de datos","Copia páginas web completas"],a:0,e:"El mecanismo básico es la predicción del siguiente token."},
 {q:"¿Por qué puede inventarse datos (alucinar)?",o:["Porque genera texto plausible, no comprueba si es verdad","Porque tiene un virus","Porque está conectado a internet"],a:0,e:"Produce lo que suena probable; por eso hay que verificar los datos importantes."},
 {q:"¿Qué es la «memoria de trabajo» de la IA en una conversación?",o:["La información que tiene presente dentro de esa conversación (su contexto)","Todo lo que has escrito en tu vida","Lo que guarda en tu móvil"],a:0,e:"Trabaja con lo que cabe en su ventana de contexto en esa conversación."},
 {q:"¿Qué significa que la IA es «dirigible» (steerability)?",o:["Que lo que le pides y cómo se lo pides cambia mucho su respuesta","Que se puede conducir un coche con ella","Que siempre responde igual"],a:0,e:"Las instrucciones orientan su comportamiento y el resultado."}],
msgen:[
 {q:"¿Qué es la IA generativa?",o:["IA que crea contenido nuevo (texto, imágenes, código…) a partir de lo aprendido","IA que solo clasifica datos en categorías","Un buscador de internet"],a:0,e:"Genera contenido nuevo a partir de patrones aprendidos."},
 {q:"La IA generativa es parte de…",o:["El deep learning (aprendizaje profundo)","La contabilidad","Las hojas de cálculo"],a:0,e:"Es un subconjunto del deep learning, que a su vez es parte del machine learning."},
 {q:"¿Qué es una «alucinación»?",o:["Una respuesta que suena convincente pero es incorrecta o inventada","Un error de conexión","Una imagen borrosa"],a:0,e:"Por eso conviene revisar lo que genera."},
 {q:"¿Qué tecnología impulsa los modelos de lenguaje actuales?",o:["Los transformers","Las tarjetas perforadas","El Bluetooth"],a:0,e:"La arquitectura transformer es la base de los modelos de lenguaje modernos."}],
ms:[
 {q:"¿Qué es «fundamentar» (grounding) una respuesta de la IA?",o:["Darle información fiable y relevante para que base su respuesta en ella","Pedirle que responda más rápido","Apagarla y encenderla"],a:0,e:"Con buen contexto y fuentes, la respuesta es más pertinente y precisa."},
 {q:"¿Para qué es útil una herramienta como NotebookLM?",o:["Para que la IA responda a partir de tus propios documentos","Para editar fotos","Para hacer videollamadas"],a:0,e:"Trabaja sobre las fuentes que tú le das."},
 {q:"¿Qué hace una buena instrucción (prompt) en el trabajo?",o:["Dar contexto, la tarea concreta y el formato de salida","Ser lo más corta posible, aunque sea ambigua","Usar mayúsculas"],a:0,e:"Contexto + tarea + formato mejoran mucho el resultado."},
 {q:"¿Qué es un asistente personalizado (como una Gem)?",o:["Unas instrucciones guardadas para repetir una tarea siempre igual de bien","Un tipo de virus","Una cuenta de pago obligatoria"],a:0,e:"Sirve para automatizar tareas que repites."}],
afl:[
 {q:"¿Cuáles son las 4D de AI Fluency?",o:["Delegación, Descripción, Discernimiento y Diligencia","Datos, Diseño, Desarrollo y Despliegue","Decidir, Dibujar, Dictar y Documentar"],a:0,e:"Son las cuatro competencias del marco de AI Fluency."},
 {q:"¿Qué es la Delegación?",o:["Decidir qué parte del trabajo hace una persona y qué parte la IA","Pedirle a un compañero que use la IA por ti","Copiar y pegar la respuesta sin mirarla"],a:0,e:"Delegar bien es elegir cuándo y cómo usar la IA."},
 {q:"¿Qué es el Discernimiento?",o:["Evaluar con criterio lo que te devuelve la IA","Escribir prompts muy largos","Usar varias IA a la vez"],a:0,e:"Es juzgar la calidad y la exactitud del resultado."},
 {q:"¿Qué implica la Diligencia?",o:["Usar la IA de forma responsable, transparente y haciéndote cargo del resultado","Trabajar más horas","Usar siempre la última versión"],a:0,e:"Eres responsable de lo que produces con IA."}],
c101:[
 {q:"¿Para qué sirven los Proyectos?",o:["Para guardar contexto e instrucciones y no repetirlos en cada conversación","Para planificar vacaciones","Para pagar la suscripción"],a:0,e:"Un proyecto reúne documentos e instrucciones reutilizables."},
 {q:"¿Qué es un artifact?",o:["Un contenido que se crea aparte (documento, tabla, página) y puedes reutilizar","Un error del sistema","Un tipo de contraseña"],a:0,e:"Los artifacts son piezas de contenido independientes."},
 {q:"¿Qué permiten los conectores?",o:["Conectar la IA con tus herramientas (correo, calendario, documentos…)","Cargar el móvil","Hablar por teléfono"],a:0,e:"Dan acceso a tu información en otras aplicaciones."},
 {q:"¿Cuándo usarías el modo investigación?",o:["Para temas complejos que necesitan buscar y contrastar varias fuentes","Para saludar","Para escribir una palabra"],a:0,e:"Está pensado para análisis a fondo."}],
smb:[
 {q:"En una pequeña empresa, ¿qué significa «la persona en el bucle»?",o:["Que una persona revisa y decide en los puntos importantes","Que un empleado vigila el ordenador todo el día","Que la IA toma todas las decisiones"],a:0,e:"La IA ayuda, pero las decisiones relevantes las valida una persona."},
 {q:"¿Por qué es importante el uso transparente de la IA?",o:["Para mantener la confianza de clientes y equipo sobre cómo y cuándo se usa","Para gastar menos electricidad","No es importante"],a:0,e:"Ser claros sobre el uso de IA genera confianza."},
 {q:"¿Qué marco recorre el curso?",o:["Las 4D: Delegación, Descripción, Discernimiento y Diligencia","El método Kanban","La contabilidad de costes"],a:0,e:"Aplica las 4D al día a día de una empresa."},
 {q:"¿Qué haces con un resultado de la IA antes de enviarlo a un cliente?",o:["Revisarlo y refinarlo","Enviarlo tal cual","Traducirlo al inglés"],a:0,e:"Revisar y refinar es parte del trabajo con IA."}],
biz:[
 {q:"¿De qué trata «IA generativa: más allá del chatbot»?",o:["De ver el potencial real de la IA generativa en la organización y su estrategia","De programar un chatbot desde cero","De reparar ordenadores"],a:0,e:"Va de estrategia y valor de negocio."},
 {q:"Al empezar con IA en una organización, ¿qué conviene priorizar?",o:["Casos de uso con valor claro para el negocio","Comprar todas las herramientas posibles","Esperar a que la IA madure"],a:0,e:"Empezar por casos de valor facilita la adopción."},
 {q:"¿Qué es un modelo de base (foundation model)?",o:["Un modelo grande entrenado con muchos datos que se adapta a muchas tareas","El manual del empleado","Una hoja de cálculo"],a:0,e:"Son la base de muchas aplicaciones de IA generativa."},
 {q:"¿Qué debe incluir una estrategia de IA generativa?",o:["Objetivos de negocio, personas, datos y uso responsable","Solo el presupuesto de licencias","Únicamente al equipo de IT"],a:0,e:"La estrategia es de negocio y de personas, no solo tecnológica."}],
hfa:[
 {q:"¿Qué es un agente de IA?",o:["Un sistema que razona, usa herramientas y actúa para lograr un objetivo","Un vendedor de seguros","Un chatbot que solo saluda"],a:0,e:"Un agente combina un modelo con herramientas y acciones."},
 {q:"¿Cuál es el ciclo básico de un agente?",o:["Pensar → actuar → observar","Copiar → pegar → guardar","Encender → apagar"],a:0,e:"Razona, ejecuta una acción y observa el resultado para decidir el siguiente paso."},
 {q:"¿Para qué usa herramientas un agente?",o:["Para hacer cosas que el modelo solo no puede: buscar, calcular, consultar datos…","Para decorar la interfaz","No las usa"],a:0,e:"Las herramientas amplían lo que puede hacer."},
 {q:"¿Para qué sirven los frameworks de agentes?",o:["Para construir agentes más rápido con piezas ya hechas","Para diseñar logotipos","Para comprimir archivos"],a:0,e:"Aportan estructura y componentes reutilizables."}]
};
