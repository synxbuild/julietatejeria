/**
 * All the copy and business data of the landing lives here.
 * Text between *asterisks* is set in the italic accent typeface.
 * A `null` value or a `pending` field is something the client still has to confirm:
 * the page shows it with a visible "Falta" tag so it cannot be published by accident.
 */
export const event = {
  name: "La última dieta",
  dates: "13 al 17 de enero",
  // Still to be confirmed.
  price: "USD 27",
  checkoutUrl: null as string | null,
  vslUrl: null as string | null,
  // Only fill this in with a real limit.
  spots: null as string | null,
  // Not confirmed yet, so the page does not mention a time.
  webinarTime: null as string | null,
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
  items: [
    { day: "Mié", date: 13, title: "Por qué siempre vuelves a empezar", text: "Repasas tu última semana y encuentras el momento exacto en que te dejas para después." },
    { day: "Jue", date: 14, title: "Cómo te hablas", text: "Tomas esa frase que te dices cuando algo sale mal y practicas otra manera de responderte." },
    { day: "Vie", date: 15, title: "Comer con más calma y menos culpa", text: "Aprendes a seguir con tu día después de comer algo que no tenías planeado." },
    { day: "Sáb", date: 16, title: "10 minutos de movimiento", text: "Haces una rutina corta con Juli, en casa, que puedas sostener en una semana ocupada." },
    { day: "Dom", date: 17, title: "Webinar en vivo con Juli", text: "Cierran juntas el reto y sales con un plan para el lunes, y otro por si el lunes se complica.", live: true },
  ],
};

export const offer = {
  title: "Todo esto entra *en tu lugar*",
  items: [
    { title: "Grupo del reto", text: "Los cinco días acompañada por Juli y por mujeres que están en lo mismo." },
    { title: "Audios de Juli", text: "Para escucharla cuando aparezca el “ya lo arruiné”." },
    { title: "Meditación con la coach", text: "Una práctica guiada para bajar la exigencia y volver a ti." },
    { title: "Webinar en vivo", text: "El cierre del reto, el domingo 17 de enero." },
  ],
  cta: "Quiero mi lugar",
};

export const bio = {
  title: "Soy Juli Tejería, *nutricionista y mamá*",
  paragraphs: [
    "Antes de tener a mi hijo me encantaba ir al gimnasio y ver cómo cada vez podía levantar más peso. Después de ser mamá, hasta encontrar un momento para mí se volvió difícil. Y eso que me dedico a esto.",
    "Por eso quiero que lo que hagamos juntas te sirva también en esos días.",
  ],
};

export type Faq = { q: string; a?: string; pending?: string };
export const faq: Faq[] = [
  { q: "¿Qué pasa si no puedo conectarme en vivo?", pending: "si el webinar queda grabado y por cuánto tiempo" },
  { q: "¿Necesito gimnasio?", a: "No. La rutina es de 10 minutos y la haces en tu casa." },
  { q: "¿Cuánto tiempo por día?", a: "El movimiento son 10 minutos.", pending: "minutos totales por día y duración del webinar" },
  { q: "¿Es una dieta?", a: "No vas a recibir un menú con cantidades. Vas a trabajar tu relación con la comida, con tu cuerpo y contigo misma." },
  { q: "¿Cómo recibo el acceso?", pending: "por dónde llega el acceso y en cuánto tiempo" },
];

export const closing = {
  title: "El lunes 18 *no empiezas de cero.*",
  text: "Empiezas el miércoles 13, con Juli.",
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
      "Tu inscripción incluye el grupo del reto, los audios de Juli, la meditación con la coach y el webinar en vivo del domingo 17 de enero.",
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
    { title: "Tus datos", text: ["Usamos tus datos para gestionar tu inscripción, darte acceso y comunicarnos contigo sobre el reto. No los vendemos."], pending: "correo para pedir la corrección o el borrado de datos" },
  ],
};
