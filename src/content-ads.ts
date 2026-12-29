import type { Faq } from "./content";

/**
 * Copy of the Meta Ads versions. Rules for these pages: no before/after photos and no promises about weight.
 * Same markup as content.ts: *asterisks* set the italic accent, `pending` shows a visible "Falta" tag.
 */
export const ads = {
  kicker: "Del 13 al 17 de enero de 2027",
  badges: [
    { icon: "screen", text: "Online con Juli Tejería, nutricionista" },
    { icon: "calendar", text: "Clase en vivo el domingo 17" },
  ] as const,
  // Darling's video stays out of the ads versions because it talks about kilos.
  proof: { title: "Lo que me cuentan *mis alumnas*", videoIds: ["carola", "viviana"] },
};

export const directa = {
  hero: {
    title: "Ya sabes cómo bajar de peso. En 5 días vas a aprender a",
    titleFocus: "dejar de empezar de cero.",
    lead: "En este desafío de 5 días, vamos a trabajar juntas en los pensamientos, emociones y hábitos que te hacen volver una y otra vez al mismo punto.",
  },
  cta: "Quiero sumarme al desafío",
  tried: {
    items: ["Dietas", "Nutricionistas", "Restricciones", "Entrenamientos"],
    text: "Has intentado tantas cosas que probablemente ya sabes lo que tienes que hacer.",
    closing: "Lo difícil es sostenerlo cuando la vida se complica.",
  },
  audience: {
    title: "Es para ti si…",
    items: [
      "Empiezas con mucha motivación, pero en cuanto comes algo que no tenías planeado, sientes que fallaste.",
      "Faltas un día al gimnasio y te cuesta retomar la rutina el resto de la semana.",
      "Ya sabes qué hacer. Lo difícil es retomarlo cuando pierdes el ritmo.",
    ],
  },
  kit: {
    title: "Lo que vas a *tener a mano*",
    items: [
      { id: "guide", title: "Guía práctica", text: "Descubre en qué momento sueles dejar lo tuyo para después." },
      { id: "routine", title: "Rutina conmigo", text: "Pon el video y entrena conmigo 10 minutos en casa." },
      { id: "audio", title: "Audio guiado", text: "Escúchalo cuando empieces a pensar “ya lo arruiné”." },
      { id: "roadmap", title: "Hoja de ruta personalizada", text: "Elige cómo retomar según lo que suele pasar en tu semana." },
    ] as const,
  },
  days: {
    title: "Así serán *los cinco días*",
    items: [
      { day: "Mié", date: 13, title: "Detecta qué te hace dejar tu rutina." },
      { day: "Jue", date: 14, title: "Practica cómo hablarte cuando algo no sale como esperabas." },
      { day: "Vie", date: 15, title: "Decide cómo seguir después de comer algo que no habías planeado." },
      { day: "Sáb", date: 16, title: "Entrena conmigo en casa." },
      { day: "Dom", date: 17, title: "Clase en vivo conmigo para preparar tu próxima semana.", live: true },
    ],
  },
  bio: {
    title: "Soy Juli Tejería",
    paragraphs: ["Soy nutricionista y mamá. Creé este desafío porque sé lo difícil que puede ser mantener una rutina cuando la semana se llena de imprevistos, incluso si sabes exactamente qué hacer."],
  },
  offer: {
    title: "Del 13 al 17 de enero, *hagámoslo juntas*",
    text: "Cinco días online y una clase en vivo conmigo el domingo 17.",
    items: ["Guía práctica", "Rutina conmigo", "Audio guiado", "Hoja de ruta personalizada", "Clase en vivo del domingo 17"],
  },
  faqTitle: "Antes de inscribirte",
  faq: [
    { q: "¿Cuánto tiempo necesito al día?", a: "La rutina para entrenar conmigo dura 10 minutos.", pending: "minutos totales por día y duración de la clase del domingo" },
    { q: "¿Lo puedo hacer desde mi casa?", a: "Sí. El desafío es online.", pending: "espacio y materiales para la rutina" },
    { q: "¿Cómo recibo el acceso?", a: "Una vez confirmado tu pago, entras al grupo de WhatsApp del desafío. Ahí recibes las instrucciones." },
    { q: "¿Y si no puedo conectarme el domingo?", pending: "hora y zona horaria de la clase, y si queda grabada" },
  ] satisfies Faq[],
  closing: "Quiero que la próxima vez que cambien tus planes *sepas cómo seguir.*",
};

export const dolor = {
  hero: {
    title: "Tienes tiempo para todo el mundo. Estos 5 días",
    titleFocus: "son para ti.",
    lead: "La última dieta. Un desafío online de 5 días conmigo, Juli Tejería, para aprender a cuidarte incluso en las semanas más ocupadas.",
    cta: "Ver el precio y sumarme",
    stub: "5 días",
  },
  cta: "Quiero sumarme al desafío",
  slip: {
    title: "¿Te resulta *familiar?*",
    steps: [
      { quote: "“Esta semana sí”.", text: "Te prometes reservar tiempo para ti." },
      { quote: "“El lunes empecé muy bien”.", text: "Logras organizarte." },
      { quote: "“Hoy no tuve tiempo”.", text: "Una reunión se alargó y ya no pudiste ir al gimnasio." },
      { quote: "“Otra vez fallé”.", text: "Te frustras porque de verdad querías entrenar." },
      { quote: "“Mejor vuelvo el lunes”.", text: "Y todavía es miércoles." },
    ],
  },
  others: {
    title: "Cuando tu tiempo termina siendo *para los demás*",
    paragraphs: [
      "Si tu hijo tiene una cita médica, buscas la manera de llevarlo. Si tienes una reunión, te organizas. Pero cuando llega el momento de entrenar, ¿qué tan fácil te resulta decir “lo hago después”?",
      "Antes de pensar que te falta fuerza de voluntad, fíjate en cuántas veces cambias tus planes para atender las necesidades de los demás.",
    ],
    // Drawn from the text above
    agenda: ["Cita médica de tu hijo", "La reunión"],
    hers: { text: "Entrenar", note: "Después" },
  },
  way: {
    title: "Vamos a practicar *qué hacer justo ahí*",
    text: "Durante cinco días vamos a identificar cuándo dejas tus planes para después, cómo te hablas cuando algo sale mal y qué puedes hacer para retomar tu rutina ese mismo día.",
    ask: "Por ejemplo, si hoy no pudiste ir al gimnasio, ¿qué podrías hacer en casa con el tiempo que te queda?",
  },
  bio: {
    title: "Soy Juli, *nutricionista y mamá*",
    paragraphs: ["Tengo una empresa, una familia y muchas cosas que hacer. Quiero mostrarte cómo encontrar tiempo para ti sin tener que esperar a que todo lo demás esté resuelto."],
  },
  offer: {
    title: "Tu entrada a *La última dieta*",
    text: "Cinco días online del 13 al 17 de enero. Vamos a trabajar juntas tu relación con la comida, el entrenamiento y la forma en que te hablas.",
    items: [
      "Una guía para reconocer cuándo empiezas a dejarte para después.",
      "Un audio para trabajar lo que te dices cuando sientes que fallaste.",
      "Una rutina breve para seguir conmigo en casa.",
      "Una clase en vivo el domingo 17 para planificar la próxima semana.",
    ],
  },
  closing: {
    title: "¿Cuánto llevas esperando *una semana más tranquila?*",
    text: "A veces llega el domingo, miras todo lo que hiciste por los demás y te das cuenta de que lo único que quedó pendiente, otra vez, fue lo tuyo.",
    last: "Esta semana, reservemos un momento para ti.",
    cta: "Quiero sumarme",
  },
};

/** Page after an approved payment. */
export const thanks = {
  title: "Ya tienes *tu lugar*",
  lead: "Nos vemos del 13 al 17 de enero. Te queda un paso.",
  group: { title: "Entra al grupo de WhatsApp", text: "Ahí vas a recibir las instrucciones y todo lo del desafío.", cta: "Entrar al grupo" },
  dates: { title: "Guarda las fechas", text: "Empezamos el miércoles 13 y cerramos con la clase en vivo del domingo 17." },
};
