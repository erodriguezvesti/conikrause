import type { LetterBlock, Question } from "./types";

export const person = {
  name: "Coni",
  author: "Esteban",
  signature: "tu gugui",
} as const;

export const gate = {
  hint: "lo mejor que hemos construido juntos",
  answers: ["hijas", "nuestras hijas", "las hijas", "mis hijas"],
  maxAttempts: 5,
} as const;

export const welcome = {
  title: "Feliz cumpleaños, Coni",
  body: "Sabes que lo mejor que sé hacer son cosas digitales. Así que, con todo el amor que un developer puede poner en un teclado, te hice esto. 10 preguntas, y al final algo para ti.",
  cta: "Empezar",
} as const;

export const questions: Question[] = [
  { id: 1, title: "¿Dónde comenzó nuestra historia?" },
  { id: 2, title: "¿Qué fue lo primero que pensé de ti?" },
  { id: 3, title: "¿Cuál fue nuestra primera salida juntos?" },
  { id: 4, title: "¿Quién dio el primer paso?" },
  { id: 5, title: "¿Cuál ha sido uno de nuestros momentos más felices juntos?" },
  { id: 6, title: "¿Qué es algo pequeño que siempre hacemos y nos hace felices?" },
  { id: 7, title: "¿En qué momento sentiste que esto era algo especial de verdad?" },
  { id: 8, title: "¿Qué es lo que más amas de nuestra familia?" },
  { id: 9, title: "¿Qué crees que nuestras hijas han traído a nuestras vidas?" },
  { id: 10, title: "Si tuvieras que describir nuestra historia en una frase, ¿cuál sería?" },
];

export const letter: LetterBlock[] = [
  {
    type: "paragraph",
    text: "Ya desde el 2018 que estamos celebrando cada 21 de abril tu cumpleaños. Es loco y difícil ponerme a pensar y recordar cada momento que hemos vivido desde ese primer día en que me hablaste preguntando inocentemente (o quizás no tanto) \u201CPara donde vas hoy?\u201D. Quizás nunca te lo he dicho o quizás sí, pero cada vez que hablábamos, durante todos esos años desde que nos conocimos, mi guatita se revolvía y mi mente no paraba de pensar en ti por varios días. Esa vez que te pasé a ver a tu departamento y luego te fui a dejar al trabajo, o esa vez que se quedó en pana tu bus justo acá en Curauma, me acuerdo que me estaba vistiendo y corrí más rápido que nunca para llegar pronto y que no te fueras. ¿Estaríamos donde estamos hoy si ese mensaje no hubiese llegado a mi Facebook ese día?",
  },
  {
    type: "image",
    src: "/letter/fb-mensaje-inicial.png",
    alt: "Mensaje de Facebook: \u2018Para donde vas hoy?\u2019 — 27/1/18, 10:21 pm",
    width: 644,
    height: 194,
  },
  {
    type: "paragraph",
    text: "Alguna vez, de pequeño, 14–15 años, conversaba con mi mamá y le pregunté cómo se sabía cuando llegaba esa persona para casarse, y me respondió: \u201CSólo llega, y te darás cuenta\u201D. Y ese día, 27 de enero, mi corazón sabía que ya no había vuelta atrás. Pasarte a buscar, salir juntos por fin en paz, el robo de mi billetera, que lo resolvieras en el Ibis y disfrutar esa primera noche durmiendo juntitos son cosas que nunca voy a olvidar. Podré olvidar dónde dejo las llaves o dónde dejo mi billetera todos los días, pero ese día lo atesoro en mi corazón como uno de los recuerdos más importantes de mi vida.",
  },
  {
    type: "paragraph",
    text: "Es loco pensar que solo 2 semanas después de ese 27 de enero ya me mandabas casas donde viviríamos, como si hubieses sabido también lo que el destino nos prepararía.",
  },
  {
    type: "image",
    src: "/letter/fb-casas.png",
    alt: "Captura de Facebook: Coni mandando casas donde vivir \u2014 \u2018Ahí vamos a vivir\u2019",
    width: 670,
    height: 798,
  },
  {
    type: "paragraph",
    text: "Unos meses después de eso ya estábamos viviendo juntos en nuestro departamento. Esa champagne con copitas que me llevaste el día en que lo recibimos y esas idas al Ikea buscando con qué decorarlo son otros de los momentos que atesoro en mi vida con mucho cariño y amor.",
  },
  {
    type: "paragraph",
    text: "Poco después vinieron nuestras primeras vacaciones. Pensé que nos íbamos a matar el uno al otro, pero creo que fue un impulso para que todo esto siguiera creciendo y formándose, entendiéndonos cada día más, o quizás queriéndonos cada día más.",
  },
  {
    type: "paragraph",
    text: "Estos 8 años han estado llenos de aventuras, subidas y bajadas. Hemos peleado, planeado, nos hemos puteado y también hemos llorado, juntos y a veces por separado. Hemos pasado por tantas cosas que intento e intento pensar y se me vienen recuerdos distintos cada vez, ¡se me hace imposible escribirlos todos!",
  },
  {
    type: "paragraph",
    text: "Gracias por este tiempo, por tu paciencia, por tu dedicación a la casa, a las niñas. Eres una pareja, mujer y madre increíble; si pudiese elegir nuevamente, te elegiría 500 veces más. Gracias por escuchar mis consejos, por creer que soy increíble, y gracias por hacerme sentir increíble.",
  },
  {
    type: "paragraph",
    text: "Cada día podría parecer una rutina, pero siempre te encargas de que no lo sea. Eres una mujer muy especial que, aunque no lo digas y siempre digas lo contrario, tiene unas ganas de vivir, de disfrutar la vida y de sorprender que hacen que nuestra rutina se quiebre y empecemos a vivir y disfrutar las cosas de otra forma. Me has hecho cambiar mi switch, valorar más la familia y apreciar la bella familia que tengo y que hemos formado.",
  },
  {
    type: "paragraph",
    text: "Gracias por darme la confianza de creer que todo lo puedo lograr, por no dejarme botar esos proyectos que alguna vez tuve ganas de terminar. Eres todo lo que necesito y todo lo que quiero en esta vida. Espero que estos 8 cumpleaños juntos se transformen en 40 más, y lleguemos a viejitos mirando hacia atrás todo lo que logramos, las pruebas duras por las que pasamos, y nos vayamos de esta vida felices y orgullosos de todo lo que construimos.",
  },
  {
    type: "paragraph",
    text: "Ojalá en este punto de la carta estés aunque sea con una lagrimita en los ojos. La idea inicial de hacer esto en una página web con preguntitas es porque es lo mejor que sé hacer, y para ti, siempre voy a querer lo mejor. Daría mi vida por ti y espero demostrarlo siempre.",
  },
  {
    type: "paragraph",
    text: "Ahora, empieza a pensar qué te vas a llevar, porque como tú dijiste una vez, uno siempre vuelve al lugar donde fue feliz.",
  },
];

export const surprise = {
  cta: "Presiona aquí",
  tickets: {
    src: "/letter/pasajes-cancun.png",
    alt: "Pasajes de avión a Cancún, agosto 2026",
    width: 1650,
    height: 1648,
    caption: "Nos vamos a Cancún, mi amor \u2728",
  },
} as const;
