import type { Faq } from "./content";

/**
 * Copy of the Meta Ads versions. Rules for these pages: no before/after photos and no promises about weight.
 * Short on purpose: one idea per tile, the grids and drawings do the rest.
 * Same markup as content.ts: *asterisks* set the italic accent, `pending` shows a visible "Falta" tag.
 */
export const ads = {
  kicker: "Del 13 al 17 de enero de 2027",
  lead: "Un desafío online con Juli Tejería, nutricionista.",
  gets: [
    { icon: "page", text: "Guía de 5 días" },
    { icon: "compass", text: "Mapa personal" },
    { icon: "audio", text: "Audio guiado" },
    { icon: "live", text: "En vivo con Juli" },
  ] as const,
  cta: "Quiero mi entrada",
  moments: {
    hint: "Toca lo que más te pasa",
    start: { day: "Miércoles", date: 13, reply: "Renuncias a la versión de ti que siempre vuelve a empezar." },
    // In the order of the days: the selection plays through them by itself.
    items: [
      { icon: "cookie", text: "Comí algo que no tenía planeado", day: "Jueves", date: 14, reply: "Practicas otra forma de responderte cuando algo sale mal." },
      { icon: "compass", text: "Copio lo que le sirve a otra", day: "Viernes", date: 15, reply: "Te llega un mapa hecho con tus datos, a tu medida." },
      { icon: "heart", text: "Me da culpa dedicarme tiempo", day: "Sábado", date: 16, reply: "Haces una meditación guiada para soltar esa culpa." },
      { icon: "calendar", text: "Se me complicó la semana", day: "Domingo", date: 17, reply: "Sales con un camino claro para sostenerlo todo el año." },
    ] as const,
  },
  parts: { guide: "Guía de 5 días", map: "Tu mapa personal", meditation: "Meditación guiada", letters: "Ejercicios prácticos", routine: "Rutina de 10 minutos", live: "Encuentro en directo", workbook: "Tu game plan 2027" },
  group: "Grupo de WhatsApp",
  bonus: "Bonus extra",
  liveDate: "Domingo 17",
  steps: {
    title: "Así de fácil",
    items: [
      { icon: "card", text: "Pagas tu entrada" },
      { icon: "chat", text: "Entras al grupo de WhatsApp" },
      { icon: "calendar", text: "El 13 empezamos" },
    ] as const,
  },
  // Darling's video stays out of the ads versions because it talks about kilos.
  proof: { title: "Lo que me cuentan *mis alumnas*", videoIds: ["carola", "viviana"] },
};


export const directa = {
  description: "En este desafío de 5 días, vamos a trabajar juntas en los pensamientos, emociones y hábitos que te hacen volver una y otra vez al mismo punto.",
  hero: { title: "Ya sabes cómo bajar de peso. En 5 días vas a aprender a", titleFocus: "dejar de empezar de cero.", photo: "cake" as const },
  moments: "¿Qué te hace *empezar de cero?*",
  days: {
    title: "Así serán *los cinco días*",
    items: [
      { day: "Mié", date: 13, title: "Renuncia a empezar de cero" },
      { day: "Jue", date: 14, title: "Cómo te hablas y cómo comes" },
      { day: "Vie", date: 15, title: "Recibe tu mapa personal" },
      { day: "Sáb", date: 16, title: "Suelta la culpa" },
      { day: "Dom", date: 17, title: "Encuentro en directo conmigo", live: true },
    ],
  },
  bio: { title: "Soy Juli Tejería", text: "Soy nutricionista y mamá. Sé lo difícil que puede ser mantener una rutina cuando la semana se llena de imprevistos.", photo: { src: "/juli/bio-pink.webp", alt: "Juli en una charla, con un conjunto rosa" } },
  offer: { title: "Del 13 al 17 de enero, *hagámoslo juntas*" },
  faqTitle: "Antes de inscribirte",
  faq: [
    { q: "¿Cuánto tiempo necesito al día?", a: "La rutina dura 10 minutos y el encuentro del domingo, dos horas.", pending: "minutos por día de los ejercicios" },
    { q: "¿Lo puedo hacer desde mi casa?", a: "Sí. El desafío es online.", pending: "espacio y materiales para la rutina" },
    { q: "¿Y si no puedo conectarme el domingo?", pending: "hora y zona horaria del encuentro, y si queda grabado" },
  ] satisfies Faq[],
  closing: "Quiero que la próxima vez que cambien tus planes *sepas cómo seguir.*",
};

export const dolor = {
  description: "La última dieta. Un desafío online de 5 días conmigo, Juli Tejería, para aprender a cuidarte incluso en las semanas más ocupadas.",
  hero: { title: "Tienes tiempo para todo el mundo. Estos 5 días", titleFocus: "son para ti.", photo: "talk" as const, cta: "Ver qué incluye" },
  slip: {
    title: "¿Te resulta *familiar?*",
    steps: ["“Esta semana sí”", "“El lunes empecé muy bien”", "“Hoy no tuve tiempo”", "“Otra vez fallé”", "“Mejor vuelvo el lunes”"],
    last: "Y todavía es miércoles.",
  },
  others: {
    title: "Cuando tu tiempo termina siendo *para los demás*",
    text: "¿Cuántas veces cambias tus planes para atender las necesidades de los demás?",
    agenda: ["Cita médica de tu hijo", "La reunión"],
    hers: { text: "Entrenar", note: "Después" },
  },
  moments: "Vamos a practicar *qué hacer justo ahí*",
  bio: { title: "Soy Juli, *nutricionista y mamá*", text: "Tengo una empresa, una familia y muchas cosas que hacer. Quiero mostrarte cómo encontrar tiempo para ti.", photo: { src: "/juli/bio-office.webp", alt: "Juli trabajando con un café en la mano" } },
  offer: { title: "Tu entrada a *La última dieta*" },
  closing: { title: "¿Cuánto llevas esperando *una semana más tranquila?*", text: "Esta semana, reservemos un momento para ti." },
};

/** Page after an approved payment. */
export const thanks = {
  title: "Ya tienes *tu lugar*",
  lead: "Nos vemos del 13 al 17 de enero. Te queda un paso.",
  group: { title: "Entra al grupo de WhatsApp", text: "Ahí vas a recibir las instrucciones y todo lo del desafío.", cta: "Entrar al grupo" },
  dates: { title: "Guarda las fechas", text: "Empezamos el miércoles 13 y cerramos con el encuentro en directo del domingo 17." },
};
