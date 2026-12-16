// Single source of truth for IRONFIT business data.
// Anything in [BRACKETS] is a placeholder that must be replaced before launch.

// Explicit .ts extension: this file is also loaded by Node's test runner.
import { telUrl, whatsappUrl } from "../lib/contact.ts";

export type DayCode = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

export type OpeningHours = {
  days: DayCode[];
  opens: string; // "HH:MM", Europe/Rome
  closes: string; // "HH:MM", Europe/Rome
};

export type Stat = {
  value: string;
  /** small unit after the number, e.g. "m²" */
  unit?: string;
  /** same size as the number, e.g. "+" */
  suffix?: string;
  label: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  cta: { label: string; href: string; external?: boolean };
  /** Richer data for services that have their own section (feeds JSON-LD too). */
  details?: {
    sectionId: string;
    serviceType: string;
    audience: string;
    equipment: string[];
  };
} & (
  | { kind: "photo"; image: { src: string; alt: string; portrait?: boolean } }
  | { kind: "type"; tint: "cool" | "red" }
);

export type WodFormat = "FOR TIME" | "AMRAP" | "EMOM";
export type WodLevel = "rx" | "scaled" | "beginner";

export type Wod = {
  /** ISO date the workout was programmed for */
  date: string;
  title: string;
  format: WodFormat;
  /** AMRAP/EMOM duration, or an optional time cap for FOR TIME */
  minutes?: number;
  rounds?: number;
  /**
   * Per level: a quantity ("15/20 cal", "10 (9/6 kg)") is shown with the
   * movement name; a full phrase ("12 knee raises") replaces the movement.
   */
  movements: { name: string; rx: string; scaled: string; beginner: string }[];
  note?: string;
};

export type Review = { author: string; text: string; rating: number; date?: string; source: "Google" };
export type Reviews = {
  googleRating?: number;
  googleCount?: number;
  googleReviewUrl: string;
  items: Review[];
};

// ---------------------------------------------------------------------------
// Contacts, legal, credits: the ONLY place these values live. UI, JSON-LD,
// WhatsApp links, map links and .ics files all read from here.
// ---------------------------------------------------------------------------
export const contact = {
  address: {
    street: "Via Lombardia 71",
    city: "Ribera",
    province: "AG",
    postalCode: "92016",
    country: "IT",
  },
  geo: { lat: "[LAT]", lng: "[LNG]" },
  phone: "[TELEFONO]",
  whatsapp: "[NUMERO WHATSAPP, formato 39...]",
  email: "[EMAIL]",
  googleMapsUrl: "[LINK GOOGLE MAPS]",
  instagram: "[INSTAGRAM]",
  facebook: "[FACEBOOK]" as string | undefined,
};

export const legal = {
  companyName: "[RAGIONE SOCIALE]",
  vat: "[P.IVA]",
  /** Flip to true once real Privacy/Cookie texts are in: removes noindex and adds the pages to the sitemap. */
  pagesReady: false,
};

export const credits = { label: "Sito realizzato da OSTOIA&CO", url: "[URL OSTOIA]" };

export const gym = {
  name: "IRONFIT",
  url: "https://ironfitribera.it",
  timeZone: "Europe/Rome",

  whatsappMessage:
    "Ciao IRONFIT! Vorrei prenotare la prova gratuita. Quando posso passare?",
  priceRange: "[FASCIA DI PREZZO]",
  areaServed: ["Ribera", "Sciacca", "Agrigento"],

  // Real opening hours of the sala (from the gym, Oct 2026). Used by the live
  // status pill, the Orari section, the FAQ and the JSON-LD.
  openingHours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "08:30", closes: "22:00" },
    { days: ["Sa"], opens: "09:00", closes: "14:00" },
    { days: ["Su"], opens: "09:00", closes: "13:00" },
  ] satisfies OpeningHours[],

  functionalMessage: "Ciao! Vorrei provare una lezione di functional training a IRONFIT.",

  // Workout of the day. Example seeded from the one written on the mirror;
  // replace daily (or wire to a CMS later).
  wod: {
    date: "2026-10-05",
    title: "WOD del giorno",
    format: "FOR TIME",
    rounds: 4,
    movements: [
      { name: "Row", rx: "15/20 cal", scaled: "12/15 cal", beginner: "10 cal" },
      { name: "Toes to bar", rx: "20", scaled: "12 knee raises", beginner: "10 knee raises" },
      { name: "Wall ball", rx: "10 (9/6 kg)", scaled: "10 (6/4 kg)", beginner: "10 air squat" },
      { name: "Push press", rx: "15 (40/30 kg)", scaled: "15 (30/20 kg)", beginner: "15 (manubri leggeri)" },
    ],
  } satisfies Wod as Wod,

  nutritionMessage:
    "Ciao IRONFIT! Vorrei prenotare una consulenza per un piano alimentare personalizzato.",

  // Trust bar. `value` is the number (counts up on the client when numeric);
  // placeholders stay static until real data replaces them.
  stats: [
    { value: "600", unit: "m²", label: "di spazio, tra indoor e outdoor" },
    { value: "5", label: "trainer qualificati" },
    { value: "7", unit: "giorni su 7", label: "aperti per te" },
  ] satisfies Stat[] as Stat[],

  // Google Business Profile reviews — copy the real values, NEVER estimate.
  // Leave googleRating/googleCount undefined until known; items start empty.
  reviews: {
    googleReviewUrl: "[LINK RECENSIONI GOOGLE]",
    items: [],
  } as Reviews,

  equipment: ["Panatta", "Eleiko", "Concept2"],

  images: {
    hero: "/images/hero/hero-2560.jpg",
    heroAlt:
      "Sala pesi IRONFIT a Ribera con macchinari Panatta, rastrelliera di manubri e panca rossa regolabile",
    logo: "/logo.svg",
  },
} as const;

export const navLinks = [
  { id: "servizi", label: "Servizi" },
  { id: "functional", label: "Functional" },
  { id: "team", label: "Team" },
  { id: "orari", label: "Orari" },
  { id: "contatti", label: "Contatti" },
] as const;

// Where "Prova gratuita" CTAs point until a dedicated booking flow exists.
export const trialHref = "/#contatti";

export function whatsappHref(message: string = gym.whatsappMessage) {
  return whatsappUrl(contact.whatsapp, message);
}

// Single source for the Servizi section and the JSON-LD OfferCatalog.
export const services: Service[] = [
  {
    id: "sala-pesi",
    name: "Sala pesi",
    description:
      "Manubri, rack, panche regolabili e tutto lo spazio per allenarti come si deve.",
    cta: { label: "Scopri la sala", href: "#galleria" },
    kind: "photo",
    image: {
      src: "/images/services/sala-pesi.jpg",
      alt: "Sala pesi di IRONFIT Ribera con rastrelliera di manubri, rack e panca regolabile",
    },
  },
  {
    id: "macchinari-panatta",
    name: "Macchinari Panatta",
    description:
      "La linea Panatta, made in Italy: movimenti precisi, carichi sicuri, la stessa qualità delle palestre più esigenti.",
    cta: { label: "Vedi i macchinari", href: "#galleria" },
    kind: "photo",
    image: {
      src: "/images/services/macchinari-panatta.jpg",
      alt: "Macchinari Panatta con imbottiture rosse nella sala di IRONFIT a Ribera, sotto le luci LED a soffitto",
    },
  },
  {
    id: "functional-training",
    name: "Functional Training",
    description:
      "Rig, kettlebell, vogatori Concept2 e bilancieri Eleiko. Allenamenti intensi, in gruppo, mai uguali.",
    cta: { label: "Prova una lezione", href: "#functional" },
    details: {
      sectionId: "functional",
      serviceType: "Allenamento funzionale di gruppo con coach",
      audience: "Tutti i livelli",
      equipment: ["Rig", "Eleiko", "Concept2", "Air bike", "Kettlebell", "Anelli", "Plyo box"],
    },
    kind: "photo",
    image: {
      src: "/images/services/functional-training.jpg",
      alt: "Area functional di IRONFIT Ribera con rig, bilancieri e dischi colorati",
    },
  },
  {
    id: "personal-training",
    name: "Personal Training",
    description:
      "Lezioni private, uno a uno: un trainer tutto per te, programma su misura, tecnica corretta.",
    cta: { label: "Conosci il team", href: "#team" },
    kind: "photo",
    image: {
      src: "/images/services/personal-training.jpg",
      alt: "Personal trainer di IRONFIT assiste un atleta alla panca piana su un macchinario Panatta",
      portrait: true,
    },
  },
  {
    id: "boxe",
    name: "Boxe",
    description:
      "Lezioni di gruppo con il coach: tecnica, colpi e fiato. Lunedì, mercoledì e venerdì sera.",
    cta: { label: "Vedi gli orari", href: "/#orari?corso=boxe" },
    // TEMPORARY stock photo (assets/stock/README.md): replace with a real one.
    kind: "photo",
    image: { src: "/images/services/boxe.jpg", alt: "Pugile con i guantoni che colpisce il sacco durante un allenamento di boxe" },
  },
  {
    id: "pilates",
    name: "Pilates",
    description:
      "Core, postura e controllo. Pilates e Yogalates dal lunedì al venerdì: il complemento perfetto ai pesi.",
    cta: { label: "Scopri il Pilates", href: "/pilates" },
    // TEMPORARY stock photo (assets/stock/README.md): replace with a real one.
    kind: "photo",
    image: { src: "/images/services/pilates.jpg", alt: "Donna che fa un esercizio per gli addominali sul tappetino" },
  },
  {
    id: "nutrizione",
    name: "Nutrizione",
    description:
      "Un piano alimentare costruito su di te, per far rendere ogni allenamento.",
    cta: { label: "Scopri la nutrizione", href: "/nutrizione" },
    // TEMPORARY stock photo (assets/stock/README.md): replace with a real one.
    kind: "photo",
    image: {
      src: "/images/services/nutrizione.jpg",
      alt: "Contenitori con pasti preparati: riso, verdure, pomodori e fagioli",
      portrait: true,
    },
  },
];

/** tel: link, or the Contatti section while the number is still a placeholder. */
export function telHref() {
  return telUrl(contact.phone) ?? "/#contatti";
}

export const functionalService = services.find((s) => s.details?.sectionId === "functional")!;

// Functional section photos (warm-graded web copies, see scripts/prepare-images.mjs).
export const functionalPhotos = [
  {
    id: "room",
    src: "/images/functional-web/fx-room.jpg",
    width: 1600,
    height: 1067,
    alt: "Area functional di IRONFIT a Ribera: pavimento in gomma, pilastri bianchi, rig e anelli sotto la luce LED calda",
  },
  {
    id: "mirror",
    src: "/images/functional-web/fx-mirror.jpg",
    width: 640,
    height: 640,
    alt: "Il WOD del giorno scritto con il pennarello arancione sullo specchio della sala functional di IRONFIT",
  },
  {
    id: "rowers",
    src: "/images/functional-web/fx-rowers.jpg",
    width: 1600,
    height: 1067,
    alt: "Area functional di IRONFIT a Ribera con vogatori Concept2, kettlebell e plyo box",
  },
  {
    id: "rings",
    src: "/images/functional-web/fx-rings.jpg",
    width: 1600,
    height: 1107,
    alt: "Parete per handstand push-up e anelli nella sala functional di IRONFIT",
  },
  {
    id: "bikes",
    src: "/images/functional-web/fx-bikes.jpg",
    width: 1600,
    height: 1067,
    alt: "Air bike e dischi Eleiko nell'area functional di IRONFIT a Ribera",
  },
] as const;

/** True for unfilled data like "[NOME]" — never publish these (JSON-LD, links). */
export function isPlaceholder(value: string | undefined): boolean {
  return !value || /^\[.*\]$/.test(value.trim());
}

// ---------------------------------------------------------------------------
// Team, left to right as in the photos. Names are real (from the gym, Dec
// 2026). Roles, specialties, bios and quiz tags are PROVISIONAL (written by
// us, to be confirmed or rewritten by each trainer). Certifications and
// Instagram stay placeholders: never invent them (not shown until real).
// `tags` drive the quiz matching (lib/recommend.ts).
// ---------------------------------------------------------------------------
export type QuizGoal = "dimagrimento" | "forza" | "ipertrofia" | "benessere";
export type QuizExperience = "principiante" | "intermedio" | "esperto";
export type QuizPreference = "sala" | "functional" | "personal" | "pilates";
export type TeamTag = QuizGoal | QuizExperience | "tonificazione" | "functional" | "resistenza" | "pilates";

export type Trainer = {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  certifications: string[];
  tags: TeamTag[];
  /** studio portrait; `focus` = object-position on the face */
  portrait: { src: string; focus: string };
  /** in action with a member (card back) */
  actionPhoto?: { src: string; focus: string };
  instagram?: string;
};

const trainerPlaceholders = {
  certifications: ["[CERTIFICAZIONE]"],
  instagram: "[INSTAGRAM]",
};

export const team: Trainer[] = [
  {
    id: "trainer-01",
    name: "Gloria",
    role: "Personal trainer",
    specialty: "Dimagrimento e tonificazione",
    bio: "Ti segue dal primo giorno: tecnica pulita, carichi giusti e un programma che puoi seguire davvero, anche se parti da zero.",
    ...trainerPlaceholders,
    tags: ["dimagrimento", "tonificazione", "principiante"],
    portrait: { src: "/images/team/trainer-01.jpg", focus: "50% 18%" },
  },
  {
    id: "trainer-02",
    name: "Francesco",
    role: "Head coach",
    specialty: "Forza e ipertrofia",
    bio: "Programmi di forza e massa per chi si allena sul serio. Progressione chiara, tecnica curata e nessuna scorciatoia.",
    ...trainerPlaceholders,
    tags: ["forza", "ipertrofia", "esperto"],
    portrait: { src: "/images/team/trainer-02.jpg", focus: "50% 18%" },
    actionPhoto: { src: "/images/coaching/coaching-03.jpg", focus: "40% 30%" },
  },
  {
    id: "trainer-03",
    name: "Angelo",
    role: "Coach functional",
    specialty: "Functional e resistenza",
    bio: "Guida le lezioni di functional: allenamenti intensi, sempre diversi, scalati sul tuo livello. Fiato e forza insieme.",
    ...trainerPlaceholders,
    tags: ["functional", "resistenza", "intermedio"],
    portrait: { src: "/images/team/trainer-03.jpg", focus: "50% 18%" },
    actionPhoto: { src: "/images/coaching/coaching-04.jpg", focus: "32% 40%" },
  },
  {
    id: "trainer-04",
    name: "Simone",
    role: "Personal trainer",
    specialty: "Sala pesi e ipertrofia",
    bio: "In sala pesi ti aiuta a costruire muscolo con metodo: esercizi giusti, volume giusto, progressi che vedi.",
    ...trainerPlaceholders,
    tags: ["ipertrofia", "principiante", "intermedio"],
    portrait: { src: "/images/team/trainer-04.jpg", focus: "50% 18%" },
    actionPhoto: { src: "/images/coaching/coaching-01.jpg", focus: "35% 35%" },
  },
  {
    id: "trainer-05",
    name: "Desiree",
    role: "Coach Pilates e functional",
    specialty: "Pilates e benessere",
    bio: "Core, postura e movimento: lezioni curate per stare meglio e muoversi di più, al ritmo di ognuno.",
    ...trainerPlaceholders,
    tags: ["pilates", "functional", "benessere", "dimagrimento"],
    portrait: { src: "/images/team/trainer-05.jpg", focus: "50% 16%" },
  },
];

export function trainerWhatsappHref(trainer: Trainer) {
  return whatsappHref(`Ciao! Vorrei allenarmi con ${trainer.name} a IRONFIT.`);
}

// ---------------------------------------------------------------------------
// Quiz "Trova il tuo percorso"
// ---------------------------------------------------------------------------
export type QuizIcon =
  | "scale" | "dumbbell" | "muscle" | "heart"
  | "level1" | "level2" | "level3"
  | "solo" | "group" | "coach" | "breath";

export const quiz = {
  questions: [
    {
      id: "goal",
      title: "Qual è il tuo obiettivo?",
      options: [
        { value: "dimagrimento", label: "Perdere peso", icon: "scale" },
        { value: "forza", label: "Diventare più forte", icon: "dumbbell" },
        { value: "ipertrofia", label: "Aumentare la massa", icon: "muscle" },
        { value: "benessere", label: "Stare meglio, muovermi di più", icon: "heart" },
      ],
    },
    {
      id: "experience",
      title: "Che esperienza hai?",
      options: [
        { value: "principiante", label: "Mai allenato / ricomincio", icon: "level1" },
        { value: "intermedio", label: "Mi alleno da un po'", icon: "level2" },
        { value: "esperto", label: "Mi alleno seriamente", icon: "level3" },
      ],
    },
    {
      id: "preference",
      title: "Come ti piace allenarti?",
      options: [
        { value: "sala", label: "Da solo, con un programma", icon: "solo" },
        { value: "functional", label: "In gruppo, con energia", icon: "group" },
        { value: "personal", label: "Seguito uno a uno", icon: "coach" },
        { value: "pilates", label: "Con calma, controllo e respiro", icon: "breath" },
      ],
    },
  ],
  /** preference -> service id (see `services`) */
  serviceFor: {
    sala: "sala-pesi",
    functional: "functional-training",
    personal: "personal-training",
    pilates: "pilates",
  } satisfies Record<QuizPreference, string>,
  /** short labels used in the explanation and the WhatsApp message */
  goalLabel: {
    dimagrimento: "perdere peso",
    forza: "diventare più forte",
    ipertrofia: "aumentare la massa",
    benessere: "stare meglio",
  } satisfies Record<QuizGoal, string>,
  experienceLabel: {
    principiante: "principiante",
    intermedio: "intermedio",
    esperto: "esperto",
  } satisfies Record<QuizExperience, string>,
  preferenceLabel: {
    sala: "da solo con un programma",
    functional: "in gruppo",
    personal: "uno a uno",
    pilates: "con calma",
  } satisfies Record<QuizPreference, string>,
  /** Explanation, line 1: by preference; {goal} = "per perdere peso" etc. */
  preferenceLine: {
    sala: "In sala pesi segui un programma su misura {goal}, ai tuoi orari e con i trainer sempre a portata di mano.",
    functional: "Le lezioni di functional sono il modo più coinvolgente {goal}: allenamenti di gruppo, intensi e mai uguali.",
    personal: "Con il personal training hai un trainer tutto per te {goal}, con un programma costruito sui tuoi tempi.",
    pilates: "Il Pilates lavora su core, postura e respiro: la base giusta {goal}, al tuo ritmo.",
  } satisfies Record<QuizPreference, string>,
  goalPhrase: {
    dimagrimento: "per perdere peso",
    forza: "per diventare più forte",
    ipertrofia: "per aumentare la massa",
    benessere: "per stare meglio e muoverti di più",
  } satisfies Record<QuizGoal, string>,
  /** Explanation, line 2: by experience */
  experienceLine: {
    principiante: "Si parte dalle basi: tecnica, carichi giusti e nessuna fretta.",
    intermedio: "Hai già una base: ora servono struttura e una progressione chiara.",
    esperto: "Ti alleni sul serio: ti serve qualcuno che ti spinga oltre il plateau.",
  } satisfies Record<QuizExperience, string>,
};

// ---------------------------------------------------------------------------
// Class schedule (Orari). Set `isExample: true` only for placeholder data:
// it shows "Orari indicativi · in aggiornamento".
// Opening hours of the sala come from `gym.openingHours` (single source).
// ---------------------------------------------------------------------------
export type ClassLevel = "tutti" | "principiante" | "intermedio" | "avanzato";

export type ScheduleCategory = { id: string; label: string; color: string };

export type GymClass = {
  id: string;
  /** 1 = lunedì … 7 = domenica */
  day: number;
  start: string;
  end: string;
  name: string;
  category: string;
  /** trainer id from `team` (the name is shown only once it's real) */
  coach?: string;
  level?: ClassLevel;
  note?: string;
};

export const LEVEL_LABEL: Record<ClassLevel, string> = {
  tutti: "Tutti i livelli",
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzato: "Avanzato",
};

export const schedule: { isExample: boolean; categories: ScheduleCategory[]; classes: GymClass[] } = {
  // Real timetable, transcribed from "IRONFIT CORSI" (PDF from the gym, Oct 2026).
  // Course names as written there. Coaches and levels are not on the sheet:
  // add `coach` / `level` once known. No classes on Saturday or Sunday
  // (confirmed by the gym): the sala is open, the courses are Mon–Fri.
  isExample: false,
  categories: [
    // Crosstraining happens in the functional area: same amber as the WOD.
    { id: "crosstraining", label: "Crosstraining", color: "#F28C28" },
    { id: "pilates", label: "Pilates", color: "#B39DDB" }, // lavender, 7.8:1 on #141414
    { id: "yogalates", label: "Yogalates", color: "#5FBFA3" }, // sage = yoga colour
    { id: "boxe", label: "Boxe", color: "#D7192A" },
  ],
  classes: [
    // 08:30–09:30
    { id: "mar-yogalates", day: 2, start: "08:30", end: "09:30", name: "Yogalates", category: "yogalates" },
    { id: "gio-yogalates", day: 4, start: "08:30", end: "09:30", name: "Yogalates", category: "yogalates" },
    // 09:30–10:30
    { id: "lun-cross-0930", day: 1, start: "09:30", end: "10:30", name: "Crosstraining", category: "crosstraining" },
    { id: "mer-cross-0930", day: 3, start: "09:30", end: "10:30", name: "Crosstraining", category: "crosstraining" },
    { id: "ven-cross-0930", day: 5, start: "09:30", end: "10:30", name: "Crosstraining", category: "crosstraining" },
    // 10:30–11:30
    { id: "lun-pilates-1030", day: 1, start: "10:30", end: "11:30", name: "Pilates", category: "pilates" },
    { id: "mer-pilates-1030", day: 3, start: "10:30", end: "11:30", name: "Pilates", category: "pilates" },
    { id: "ven-pilates-1030", day: 5, start: "10:30", end: "11:30", name: "Pilates", category: "pilates" },
    // 13:30–14:30
    { id: "lun-cross-1330", day: 1, start: "13:30", end: "14:30", name: "Crosstraining", category: "crosstraining" },
    { id: "mer-cross-1330", day: 3, start: "13:30", end: "14:30", name: "Crosstraining", category: "crosstraining" },
    { id: "ven-cross-1330", day: 5, start: "13:30", end: "14:30", name: "Crosstraining", category: "crosstraining" },
    // 17:00–18:00
    { id: "lun-pilates-1700", day: 1, start: "17:00", end: "18:00", name: "Pilates", category: "pilates" },
    { id: "mar-pilates-1700", day: 2, start: "17:00", end: "18:00", name: "Pilates", category: "pilates" },
    { id: "mer-pilates-1700", day: 3, start: "17:00", end: "18:00", name: "Pilates", category: "pilates" },
    { id: "gio-pilates-1700", day: 4, start: "17:00", end: "18:00", name: "Pilates", category: "pilates" },
    { id: "ven-pilates-1700", day: 5, start: "17:00", end: "18:00", name: "Pilates", category: "pilates" },
    // 18:00–19:00
    { id: "lun-cross-1800", day: 1, start: "18:00", end: "19:00", name: "Crosstraining", category: "crosstraining" },
    { id: "mar-cross-1800", day: 2, start: "18:00", end: "19:00", name: "Crosstraining", category: "crosstraining" },
    { id: "mer-cross-1800", day: 3, start: "18:00", end: "19:00", name: "Crosstraining", category: "crosstraining" },
    { id: "gio-cross-1800", day: 4, start: "18:00", end: "19:00", name: "Crosstraining", category: "crosstraining" },
    { id: "ven-cross-1800", day: 5, start: "18:00", end: "19:00", name: "Crosstraining", category: "crosstraining" },
    // 19:00–20:00
    { id: "lun-cross-1900", day: 1, start: "19:00", end: "20:00", name: "Crosstraining", category: "crosstraining" },
    { id: "mar-pilates-1900", day: 2, start: "19:00", end: "20:00", name: "Pilates", category: "pilates" },
    { id: "mer-pilates-1900", day: 3, start: "19:00", end: "20:00", name: "Pilates", category: "pilates" },
    { id: "gio-pilates-1900", day: 4, start: "19:00", end: "20:00", name: "Pilates", category: "pilates" },
    { id: "ven-cross-1900", day: 5, start: "19:00", end: "20:00", name: "Crosstraining", category: "crosstraining" },
    // 20:00–21:00
    { id: "lun-boxe", day: 1, start: "20:00", end: "21:00", name: "Boxe", category: "boxe" },
    { id: "mar-cross-2000", day: 2, start: "20:00", end: "21:00", name: "Crosstraining", category: "crosstraining" },
    { id: "mer-boxe", day: 3, start: "20:00", end: "21:00", name: "Boxe", category: "boxe" },
    { id: "gio-cross-2000", day: 4, start: "20:00", end: "21:00", name: "Crosstraining", category: "crosstraining" },
    { id: "ven-boxe", day: 5, start: "20:00", end: "21:00", name: "Boxe", category: "boxe" },
  ],
};

// ---------------------------------------------------------------------------
// Galleria. Web copies made by scripts/prepare-gallery.mjs (shared grade).
// ---------------------------------------------------------------------------
export type GalleryZone = "sala" | "macchinari" | "functional" | "coaching";

export const GALLERY_ZONES: { id: GalleryZone; label: string }[] = [
  { id: "sala", label: "Sala pesi" },
  { id: "macchinari", label: "Macchinari" },
  { id: "functional", label: "Functional" },
  { id: "coaching", label: "Coaching" },
];

export type GalleryImage = { src: string; alt: string; zone: GalleryZone; width: number; height: number };

export const gallery: GalleryImage[] = [
  { src: "/images/gallery/sala-pesi-1.jpg", zone: "sala", width: 1800, height: 1350, alt: "Sala pesi IRONFIT a Ribera con rastrelliera di manubri, panca rossa e logo IRONFIT sulla parete" },
  { src: "/images/gallery/functional-1.jpg", zone: "functional", width: 1800, height: 1200, alt: "Area functional di IRONFIT con pavimento in gomma, rig e luce LED calda a soffitto" },
  { src: "/images/gallery/macchinari-1.jpg", zone: "macchinari", width: 1800, height: 1350, alt: "Macchinari Panatta con imbottiture rosse sotto le luci LED geometriche della sala" },
  { src: "/images/gallery/coaching-2.jpg", zone: "coaching", width: 1066, height: 1600, alt: "Personal trainer di IRONFIT assiste un atleta alla panca piana su macchina Panatta" },
  { src: "/images/gallery/sala-pesi-2.jpg", zone: "sala", width: 1800, height: 1350, alt: "Manubri, rack e panche regolabili nella sala pesi di IRONFIT Ribera" },
  { src: "/images/gallery/functional-3.jpg", zone: "functional", width: 640, height: 640, alt: "Il WOD del giorno scritto con il pennarello arancione sullo specchio della sala functional" },
  { src: "/images/gallery/functional-2.jpg", zone: "functional", width: 1800, height: 1200, alt: "Rig per trazioni e dischi colorati nell'area functional di IRONFIT" },
  { src: "/images/gallery/macchinari-2.jpg", zone: "macchinari", width: 1800, height: 1350, alt: "Stazione cavi e macchinari Panatta nella sala di IRONFIT a Ribera" },
  { src: "/images/gallery/coaching-1.jpg", zone: "coaching", width: 1600, height: 1066, alt: "Trainer di IRONFIT corregge la tecnica di un atleta su una macchina per la schiena" },
  { src: "/images/gallery/sala-pesi-3.jpg", zone: "sala", width: 1800, height: 1350, alt: "Vista della sala pesi di IRONFIT con pilastro bianco e luci LED a soffitto" },
  { src: "/images/gallery/functional-4.jpg", zone: "functional", width: 1800, height: 1200, alt: "Air bike e dischi Eleiko nell'area functional di IRONFIT a Ribera" },
  { src: "/images/gallery/macchinari-3.jpg", zone: "macchinari", width: 1800, height: 1350, alt: "Macchinari Panatta Evo e panca nella sala di IRONFIT" },
  { src: "/images/gallery/functional-5.jpg", zone: "functional", width: 1800, height: 1245, alt: "Parete per handstand push-up e anelli nella sala functional di IRONFIT" },
  { src: "/images/gallery/coaching-3.jpg", zone: "coaching", width: 1600, height: 1066, alt: "Trainer di IRONFIT segue un atleta durante le dip alla macchina" },
  { src: "/images/gallery/functional-6.jpg", zone: "functional", width: 1800, height: 1200, alt: "Vogatori Concept2, kettlebell e plyo box nell'area functional di IRONFIT" },
];

// ---------------------------------------------------------------------------
// FAQ. Answers tied to the gym's real policy end with "[DA CONFERMARE]": they
// are shown on the page but excluded from the FAQPage JSON-LD until confirmed.
// Links: [testo](#anchor) — rendered as real anchors.
// ---------------------------------------------------------------------------
const DAY_IT: Record<DayCode, string> = {
  Mo: "lunedì", Tu: "martedì", We: "mercoledì", Th: "giovedì", Fr: "venerdì", Sa: "sabato", Su: "domenica",
};
const hhmm = (t: string) => t.replace(/^0/, "");
// "dal lunedì al venerdì 8:30–22:00, sabato 9:00–14:00, domenica 9:00–13:00"
const hoursSentence = gym.openingHours
  .map((s) => {
    const days =
      s.days.length > 1 ? `dal ${DAY_IT[s.days[0]]} al ${DAY_IT[s.days[s.days.length - 1]]}` : DAY_IT[s.days[0]];
    return `${days} ${hhmm(s.opens)}–${hhmm(s.closes)}`;
  })
  .join(", ");

export const faq: { q: string; a: string }[] = [
  {
    q: "Posso provare la palestra gratis?",
    a: "Sì. La prima prova è gratuita e senza impegno: ti mostriamo la sala, conosci i trainer e ti alleni con noi. Scrivici su WhatsApp per scegliere giorno e ora.",
  },
  {
    q: "Serve il certificato medico?",
    a: "Sì, il certificato medico è obbligatorio per allenarsi a IRONFIT. Se hai dubbi su quale ti serve, scrivici su WhatsApp prima di passare.",
  },
  {
    q: "Non mi sono mai allenato: è un problema?",
    a: "Assolutamente no. I trainer ti seguono dal primo giorno: tecnica, carichi giusti e un programma adatto al tuo livello. Se non sai da dove partire, fai il [test di 30 secondi](#percorso).",
  },
  {
    q: "Che differenza c'è tra sala pesi e functional training?",
    a: "In sala pesi ti alleni con il tuo programma, ai tuoi orari, su macchinari Panatta, manubri e bilancieri. Il functional training è una lezione di gruppo guidata da un coach, con esercizi a corpo libero, bilancieri, kettlebell e vogatori: intensa e sempre diversa. Vedi [i corsi in calendario](#orari).",
  },
  {
    q: "Posso fare solo i corsi?",
    a: "Sì, puoi scegliere un abbonamento solo per i corsi che ti interessano (Functional, Pilates, Boxe), senza la sala pesi. [DA CONFERMARE]",
  },
  {
    q: "Avete il personal trainer?",
    a: "Sì, facciamo personal training privato: lezioni uno a uno con un trainer, con un programma costruito su di te. [Conosci il team](#team) e scegli con chi iniziare.",
  },
  {
    q: "Offrite consulenze di nutrizione?",
    a: "Sì, puoi prenotare una consulenza per un piano alimentare costruito sui tuoi obiettivi e sul tuo allenamento. Modalità e costi della consulenza: [DA CONFERMARE]",
  },
  {
    q: "Quali sono gli orari?",
    a: `La sala è aperta ${hoursSentence}. Trovi il calendario dei corsi nella sezione [Orari](#orari).`,
  },
  {
    q: "Ci sono corsi nel weekend?",
    a: "No: i corsi (Functional, Pilates, Yogalates e Boxe) sono dal lunedì al venerdì. Il sabato e la domenica mattina la sala è aperta per allenarti da solo o con il tuo trainer. Vedi [il calendario](#orari).",
  },
  {
    q: "C'è parcheggio?",
    a: "Sì, è possibile parcheggiare nelle vicinanze della palestra. [DA CONFERMARE]",
  },
  {
    q: "Come mi iscrivo?",
    a: "Passa in palestra negli orari di apertura oppure scrivici su WhatsApp: ti spieghiamo le formule disponibili e fissiamo la tua prova gratuita.",
  },
];

export const needsConfirmation = (text: string) => text.includes("[DA CONFERMARE]");

// ---------------------------------------------------------------------------
// Service pages: /pilates and /nutrizione. General copy (benefits, focus areas)
// is editorial and should be approved by the gym; anything about how the gym
// actually works is flagged `confirmed: false` and shown as "indicativo".
// ---------------------------------------------------------------------------
export const pilatesPage = {
  whatsappMessage: "Ciao! Vorrei provare una lezione di Pilates a IRONFIT.",
  benefits: [
    { title: "Core", text: "Addominali profondi e stabilità del tronco: la base di ogni squat, stacco e salto." },
    { title: "Postura", text: "Schiena più forte, spalle più aperte, meno fastidi dopo una giornata seduto." },
    { title: "Mobilità", text: "Più ampiezza di movimento e meno rigidità, senza forzare le articolazioni." },
    { title: "Respiro", text: "Ogni movimento segue il respiro: impari a controllarlo sotto sforzo e a calmarti dopo." },
  ],
  audience: [
    { title: "Chi si allena con i pesi", text: "Il complemento che ti mancava per muoverti meglio e recuperare prima." },
    { title: "Chi parte da zero", text: "Si comincia con calma, un esercizio alla volta. Nessuno ti giudica." },
    { title: "Chi vuole stare meglio", text: "Un'ora per te: movimenti controllati, telefono lontano, schiena che ringrazia." },
  ],
};

export type NutritionGoal = { id: string; label: string; title: string; text: string; focus: string[] };

export const nutritionPage = {
  /** The process steps describe how the gym works: show "indicativo" until confirmed. */
  stepsConfirmed: false,
  goals: [
    {
      id: "dimagrire",
      label: "Dimagrire",
      title: "Perdere peso, senza fame.",
      text: "Niente diete lampo: un piano che puoi seguire davvero, costruito sui tuoi orari e sui tuoi gusti.",
      focus: ["Calorie giuste per te, senza estremi", "Proteine per non perdere muscolo", "Abitudini che durano oltre l'estate"],
    },
    {
      id: "massa",
      label: "Mettere massa",
      title: "Crescere, non solo ingrassare.",
      text: "Allenarsi duro non basta: serve il carburante giusto, nei momenti giusti.",
      focus: ["Surplus controllato, non casuale", "Proteine distribuite nella giornata", "Pasti pratici intorno all'allenamento"],
    },
    {
      id: "performance",
      label: "Performance",
      title: "Più energia in ogni WOD.",
      text: "Per chi fa functional o si allena tanto: mangiare per rendere e recuperare.",
      focus: ["Energia prima dell'allenamento", "Recupero e idratazione dopo", "Gestione dei giorni più intensi"],
    },
    {
      id: "benessere",
      label: "Stare meglio",
      title: "Mangiare bene, senza complicarsi la vita.",
      text: "Più energia durante la giornata e un rapporto più sereno con il cibo.",
      focus: ["Pasti equilibrati e semplici", "Spesa e preparazione furbe", "Piccoli cambiamenti, risultati veri"],
    },
  ] satisfies NutritionGoal[],
  steps: [
    { title: "Primo incontro", text: "Parliamo di obiettivi, abitudini, orari e di come ti alleni." },
    { title: "Piano su misura", text: "Un piano alimentare costruito su di te, realistico da seguire ogni giorno." },
    { title: "Controlli", text: "Verifichiamo i progressi e aggiustiamo il piano quando serve." },
  ],
};

/** Trainer name for a schedule entry — only once it's a real name (never "[NOME]"). */
export function coachName(id?: string) {
  const name = team.find((t) => t.id === id)?.name;
  return name && !isPlaceholder(name) ? name : undefined;
}
