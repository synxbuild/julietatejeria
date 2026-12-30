/**
 * All the copy and business data of the landing lives here.
 * Text between *asterisks* is set in the italic accent typeface.
 * A `null` value or a `pending` field is something the client still has to confirm:
 * the page shows it with a visible "Falta" tag so it cannot be published by accident.
 */
export const event = {
  name: "La última dieta",
  dates: "13 al 17 de enero",
  price: "USD 33",
  checkoutUrl: null as string | null,
  vslUrl: null as string | null,
  // Only fill this in with a real limit.
  spots: null as string | null,
  // Not confirmed yet, so the page does not mention a time.
  liveTime: null as string | null,
};

export const hero = {
  title: "Este 2027, que tu gran objetivo no sea",
  // Framed as a selected layer, with a moving cursor.
  titleFocus: "volver a bajar de peso.",
  lead: "Ya probaste dietas, pastillas y hasta atajos. En 5 días rompes ese ciclo y empiezas a sentirte menos hinchada y con más energía.",
  badges: [
    { icon: "flame", text: "Reto de 5 días con Juli" },
    { icon: "calendar", text: event.dates },
    { icon: "screen", text: "100% online" },
  ] as const,
  cta: "Quiero romper el ciclo",
};

export const vsl = {
  title: "Es hora de transformar *más que tu físico*",
  text: "Tu relación con la comida, con tu mente y contigo misma.",
};

export const audience = {
  yesTitle: "Este reto es para ti si…",
  yes: [
    "Cada enero vuelves a escribir “bajar de peso” en tu lista de metas.",
    "Empiezas con todo y, en cuanto comes algo que no tenías planeado, sientes que fallaste.",
    "Sales a comer y al día siguiente sigues pensando en lo que “no debiste” pedir.",
    "Cuando alguien te pide un favor, lo primero que mueves es tu hora de entrenar.",
  ],
  noTitle: "No es para ti si…",
  no: [
    "Buscas otra dieta con cantidades exactas.",
    "Quieres que te prometan cuántos kilos vas a bajar en 5 días.",
    "Esperas resultados sin mirar cómo te hablas y cómo te tratas.",
  ],
};

export const manifesto = {
  title: ["No falló tu dieta.", "Falló el lugar desde donde empezaste."],
  paragraphs: [
    "Te dijeron qué comer. Cuánto entrenar. Cuántos kilos bajar.",
    "Nadie te preguntó cómo te hablas frente al espejo. Qué sientes cuando abres el refri a las once de la noche. En qué lugar de tu lista estás tú.",
    "Por eso cambias de plan cada año y terminas en el mismo lugar. Dieta, culpa, abandono. Y otra vez enero.",
    "Ese es el ciclo. Y no se termina con otra dieta. Se termina cambiando la relación con tu cuerpo, con la comida y contigo misma.",
  ],
  closing: "Tu cuerpo sigue a tu cabeza.",
  cycle: ["Dieta", "Culpa", "Abandono", "Otra vez enero"],
};

/**
 * Real testimonials published by Juli at julietatejeria.com/metodo-jufit.
 * They come from her JuFit program, not from this challenge.
 */
export const proofOne = {
  title: "Ellas también *empezaban de cero*",
  cases: [
    { id: "carla", name: "Carla", text: "En un mes, con más energía y menos estrés." },
    { id: "viviana", name: "Viviana", text: "“El cambio es heavy”. Sin dietas y sin dejar de comer." },
    { id: "paz", name: "Paz", text: "Abdomen más definido: el cambio habla solo." },
    { id: "melissa", name: "Melissa", text: "Cintura más marcada y abdomen más plano." },
  ],
};
export const proofTwo = {
  title: "Lo que cambió *después*",
  videos: [
    { id: "carola", name: "Carola", length: "0:45", text: "Venía de la dieta keto. Sale un día el fin de semana y no le pasa nada." },
    { id: "viviana", name: "Viviana", length: "0:30", text: "Venía de pautas en papel. Lo que más le ayudó: un equipo detrás." },
    { id: "darling", name: "Darling", length: "0:57", text: "En su primer embarazo subió 16-17 kg. En este, 6." },
  ],
};

export const days = {
  title: "Cinco días, *del miércoles al domingo*",
  // `gets` is what she keeps from that day.
  items: [
    { day: "Mié", date: 13, title: "Por qué vuelves a empezar", text: "Juli te cuenta su historia y, con un ejercicio práctico, renuncias a la versión de ti que siempre vuelve a empezar.", gets: ["Carta de renuncia", "Rutina de 10 min"] },
    { day: "Jue", date: 14, title: "Cómo te hablas y cómo comes", text: "Descubres por qué comes cuando estás ansiosa o cansada, y practicas otra forma de responderte cuando algo sale mal.", gets: ["Ejercicio práctico"] },
    { day: "Vie", date: 15, title: "Tu mapa personal", text: "Te llega un mapa hecho con tus datos, para que dejes de copiar lo que le sirve a otra persona y empieces a mirarte a ti.", gets: ["Mapa a tu medida"] },
    { day: "Sáb", date: 16, title: "Suelta la culpa", text: "Una meditación guiada para soltar la culpa de cuidarte, y una carta a la mujer que vas a ser.", gets: ["Meditación", "Tu carta"] },
    { day: "Dom", date: 17, title: "Encuentro en directo con Juli", text: "Dos horas en vivo para cerrar el reto. Sales con tu camino claro para sostenerlo el resto del año.", gets: ["2 horas en vivo", "Workbook"], live: true },
  ],
};

export const offer = {
  title: "Todo esto entra *en tu lugar*",
  items: [
    { when: "Los 5 días", title: "Guía de 5 días", text: "Un cuaderno con los ejercicios prácticos de cada día." },
    { when: "Miércoles 13", title: "Carta de renuncia", text: "Para despedirte de la versión de ti que siempre vuelve a empezar." },
    { when: "Viernes 15", title: "Mapa personal", text: "Hecho con tus datos, a tu medida." },
    { when: "Sábado 16", title: "Meditación guiada", text: "Un audio para soltar la culpa de cuidarte." },
    { when: "Sábado 16", title: "Carta a la mujer que vas a ser", text: "Un ejercicio para escribirle a la que ya no empieza de cero." },
    { when: "En tu casa", title: "Rutina de 10 minutos", text: "Movimiento corto con Juli, sin gimnasio." },
    { when: "Domingo 17", title: "Encuentro en directo", text: "Dos horas en vivo con Juli para cerrar el reto." },
    { when: "Los 5 días", title: "Grupo de WhatsApp", text: "Con Juli y con mujeres que están en lo mismo." },
  ],
  bonus: { label: "Bonus extra", title: "Tu *game plan* 2027", text: "Un workbook con el paso a paso para sostener lo que empezaste y no volver a caer en el ciclo." },
  cta: "Quiero mi lugar",
};

export const bio = {
  title: "Soy Juli Tejería, *nutricionista y mamá*",
  paragraphs: [
    "Subí más de 20 kilos. Ahí comprendí lo que es estar del otro lado.",
    "Antes de tener a mi hijo me encantaba ir al gimnasio y ver cómo cada vez podía levantar más peso. Después de ser mamá, hasta encontrar un momento para mí se volvió difícil. Y eso que me dedico a esto.",
    "Por eso quiero que lo que hagamos juntas te sirva también en esos días.",
  ],
};

export type Faq = { q: string; a?: string; pending?: string };
export const faq: Faq[] = [
  { q: "¿Qué pasa si no puedo conectarme en vivo?", pending: "si el encuentro queda grabado y por cuánto tiempo" },
  { q: "¿Necesito gimnasio?", a: "No. La rutina es de 10 minutos y la haces en tu casa." },
  { q: "¿Cuánto tiempo por día?", a: "La rutina son 10 minutos y el encuentro del domingo dura dos horas.", pending: "minutos por día de los ejercicios" },
  { q: "¿Es una dieta?", a: "No vas a recibir un menú con cantidades. Vas a trabajar tu relación con la comida, con tu cuerpo y contigo misma." },
  { q: "¿Cómo recibo el acceso?", pending: "por dónde llega el acceso y en cuánto tiempo" },
];

export const closing = {
  title: "Que este sea *el último enero que empiezas de cero.*",
  text: "Empezamos el miércoles 13.",
  cta: "Quiero romper el ciclo",
};

/** Draft for the client to review. `pending` marks legal data only she can provide. */
export const terms: { title: string; lead: string; sections: { title: string; text: string[]; pending?: string }[] } = {
  title: "Términos *y condiciones*",
  lead: "Estas son las condiciones para participar en La última dieta. Al inscribirte, las aceptas.",
  sections: [
    { title: "Quién organiza el reto", text: ["La última dieta es un reto de JuFit, el proyecto de Julieta Tejería."], pending: "titular o razón social, país y correo de contacto" },
    { title: "Qué incluye", text: [
      `El reto dura 5 días, del ${event.dates} de 2027, y es 100% online.`,
      "Tu inscripción incluye la guía de 5 días con ejercicios prácticos, la carta de renuncia, la carta a la mujer que vas a ser, el mapa personal, la meditación guiada, la rutina de 10 minutos, el encuentro en directo del domingo 17 de enero, el grupo de WhatsApp y, como bonus, el workbook para 2027.",
      "Si por fuerza mayor hay que cambiar una fecha o una actividad, te avisamos por los canales del reto.",
    ] },
    { title: "Precio y pago", text: [`La inscripción cuesta ${event.price} por persona y se paga una sola vez.`, "Tu banco o tu medio de pago puede sumar impuestos o cargos por cambio de moneda, que no dependen de nosotras."] },
    { title: "Cambios y devoluciones", text: ["Lo que diga esta sección no limita los derechos que te da la ley de tu país como consumidora."], pending: "política de devoluciones: si hay, en qué plazo y cómo se pide" },
    { title: "Tu salud", text: [
      "El contenido del reto es educativo. No es una consulta nutricional individual ni reemplaza un diagnóstico o un tratamiento médico o psicológico.",
      "Consulta con tu profesional de salud antes de empezar si estás embarazada o en posparto, si tienes una lesión, una enfermedad o tomas medicación, o si tienes o tuviste un trastorno de la conducta alimentaria.",
      "Si durante la rutina de movimiento sientes dolor, mareo o malestar, detente y busca atención.",
    ] },
    { title: "Resultados y testimonios", text: [
      "Cada cuerpo y cada proceso son distintos. No prometemos una cantidad de kilos ni un resultado determinado.",
      "Los testimonios y las fotos de antes y después son de alumnas del programa JuFit, que es distinto y más largo que este reto de 5 días.",
    ] },
    { title: "Uso del contenido", text: ["Los audios, videos y materiales son para tu uso personal. No se pueden compartir, revender ni publicar sin permiso por escrito."] },
    { title: "Convivencia en el grupo", text: ["El grupo es un espacio de respeto. Podemos retirar a quien agreda a otras participantes, haga publicidad o comparta fuera lo que otras cuentan ahí."] },
    { title: "Tus datos", text: ["Usamos tus datos para gestionar tu inscripción, darte acceso, preparar tu mapa personal y comunicarnos contigo sobre el reto. No los vendemos."], pending: "qué datos se piden para el mapa personal, y un correo para pedir su corrección o borrado" },
  ],
};
