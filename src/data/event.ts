/**
 * ─────────────────────────────────────────────────────────────
 *  ALLE INHALTE DER SEITE STEHEN HIER.
 *
 *  Platzhalter sind mit `null` markiert. Sobald ein Wert feststeht,
 *  einfach `null` durch den Text ersetzen, z. B.:
 *
 *      dish: null            →   dish: 'Rinderfilet mit Rotweinjus',
 *
 *  Solange ein Wert `null` ist, zeigt die Seite einen eleganten
 *  Hinweis wie „Wird noch verraten“ an.
 * ─────────────────────────────────────────────────────────────
 */

type Maybe<T> = T | null;

export interface Course {
  /** Bezeichnung des Gangs, z. B. „Vorspeise“ */
  course: string;
  /** Name des Gerichts */
  dish: Maybe<string>;
  /** Kurze Beschreibung / Zutaten */
  description: Maybe<string>;
}

export const event = {
  host: 'Björn',
  /** Zweite Zeile im großen Titel */
  heroLine: 'im Hahntrift',
  title: 'Weihnachtsabend',

  /** Startzeit = Ankunft der Gäste (lokale Zeit, Europe/Berlin) */
  start: '2026-12-19T18:00:00+01:00',
  /** Geschätztes Ende – nur für den Kalendereintrag */
  end: '2026-12-20T00:00:00+01:00',

  arrivalTime: '18:00 Uhr',
  /** Beginn des Essens */
  dinnerTime: '18:30 Uhr' as Maybe<string>,

  address: {
    street: 'Hahntrift 2',
    zip: '34270',
    city: 'Schauenburg',
    /** Koordinaten für die Karte (OpenStreetMap) */
    lat: 51.2815503,
    lon: 9.3179554,
  },

  menu: {
    intro: 'Erst knusprig, dann zart geschmort und zum Schluss ein Hauch von Zimt.',
    courses: [
      {
        course: 'Vorspeise',
        dish: 'Knusprige Weihnachtstaler',
        description: 'mit geschmolzenem Camembert und Preiselbeeren',
      },
      {
        course: 'Hauptgang',
        dish: 'Zart geschmortes Rindergulasch',
        description: 'in Rotweinsoße, dazu Pflaumenrotkraut und Klöße',
      },
      {
        course: 'Dessert',
        dish: 'Zimtwirbel mit Walnusseis',
        description: 'knusprig gebacken, auf einem Fruchtspiegel',
      },
    ] as Course[],
  },

  /** Krimidinner. ACHTUNG: Diese Seite ist öffentlich abrufbar, hier nichts eintragen, was die Lösung verrät. */
  krimi: {
    title: 'Siebzig Kerzen und',
    titleAccent: 'ein Toter',
    intro: 'Zum Menü gibt es einen Krimi.\nUnd ihr spielt alle mit.',
    story: [
      'Glasfabrikant Balthasar von Hahntrift wird siebzig und lädt zum Weihnachtsessen auf sein Gut. Er hat angekündigt, an diesem Abend „ein paar Wahrheiten zu bescheren“.',
      'Dazu kommt er nicht mehr. Kurz vor dem Essen liegt er erschlagen in seiner Bibliothek. Die Straße ist zugeschneit, die Polizei braucht bis nach dem Dessert. Und wer es war, sitzt mit am Tisch.',
    ],
    facts: [
      {
        title: 'Vor dem Abend',
        text: 'Ich schicke euch eure Rolle mit ein paar Ideen fürs Kostüm. Auswendig lernen müsst ihr nichts.',
      },
      {
        title: 'Am Abend',
        text: 'Alles Geheime steckt in versiegelten Umschlägen. Ermittelt wird zwischen den Gängen, verdächtigt die ganze Zeit.',
      },
    ],
    rule: {
      title: 'Die wichtigste Regel',
      guilty: 'Wer schuldig ist, darf lügen.',
      others: 'Alle anderen dürfen nur schweigen.',
    },
    envelope: {
      label: 'Erst am Abend öffnen',
      /** Antworten, wenn jemand vor dem Abend auf den Umschlag tippt (der Reihe nach) */
      replies: ['Finger weg. Geöffnet wird erst am Abend.', 'Immer noch nicht.', 'So macht man sich verdächtig.'],
      /** Ab der Ankunftszeit (siehe „start“) lässt sich der Umschlag öffnen */
      openLabel: 'Jetzt öffnen',
      /** Text auf dem Brief, eine Zeile je Eintrag */
      letter: [
        'Guten Abend, die Herrschaften.',
        'Legen Sie bitte das Telefon weg.',
        'Die echten Umschläge',
        'liegen auf dem Tisch.',
      ],
      signature: 'Winter, Butler',
    },
    victim: { name: 'Balthasar von Hahntrift', role: 'Gastgeber, leider verhindert' },
    /** Rollen, die nicht mitspielen, einfach löschen */
    cast: [
      { name: 'Robin von Hahntrift', role: 'Verwandtschaft' },
      { name: 'Toni Zuckerhut', role: 'Konditorei' },
      { name: 'Sascha Funkel', role: 'Glasbläserei' },
      { name: 'Alex Pfennig', role: 'Buchhaltung' },
      { name: 'Dr. Kim Aderlass', role: 'Hausarztpraxis' },
      { name: 'Charlie Lametta', role: 'Schlagerlegende' },
      { name: 'Mika Mistel', role: 'Gärtnerei' },
      { name: 'Luca Spitz', role: 'Presse' },
      { name: 'Noel Unverhofft', role: 'Überraschungsgast' },
      { name: 'Winter', role: 'Butler' },
    ],
    castNote: 'Wer davon wirklich erscheint, zeigt sich am Abend.',
  },

  wichteln: {
    /** Preisgrenze, z. B. '15 €' – Platzhalter */
    budget: 'ca. 15 €' as Maybe<string>,
    intro:
      'Nach dem Essen wird gewichtelt. Jede und jeder bringt ein Geschenk mit – und geht mit einer Überraschung nach Hause.',
    rules: [
      {
        title: 'Ein Geschenk pro Person',
        text: 'Bring ein Geschenk im vereinbarten Preisrahmen mit. Es muss nicht teuer sein – originell, lustig oder nützlich zählt mehr.',
      },
      {
        title: 'Hübsch verpackt & anonym',
        text: 'Verpacke dein Geschenk so, dass man nicht erkennt, was drin ist – und schreib keinen Namen drauf.',
      },
      {
        title: 'Ab unter den Baum',
        text: 'Leg dein Geschenk bei der Ankunft unter den Weihnachtsbaum. Dort wartet es bis nach dem Essen.',
      },
      {
        title: 'Losen, auspacken, tauschen',
        text: 'Wir ziehen Nummern. Der Reihe nach wählt jede und jeder ein Päckchen vom Stapel – oder schnappt sich ein bereits ausgepacktes. Wer beklaut wird, darf neu wählen.',
      },
    ],
  },

  dresscode: {
    /** Name des Dresscodes, z. B. 'Festlich elegant' – Platzhalter */
    title: 'Kommt in eurer Rolle' as Maybe<string>,
    /** Kurze Erklärung – Platzhalter */
    description:
      'Ideen fürs Kostüm stehen in eurer persönlichen Einladung. Festlich mit einem Augenzwinkern reicht völlig, neu kaufen müsst ihr nichts.' as Maybe<string>,
  },

  closing: 'Ich freue mich auf euch!',
};

/** Formatierte Datumsangaben (deutsch) */
const startDate = new Date(event.start);
export const dateLong = new Intl.DateTimeFormat('de-DE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Berlin',
}).format(startDate); // „Samstag, 19. Dezember 2026“

export const dateShort = new Intl.DateTimeFormat('de-DE', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/Berlin',
}).format(startDate); // „19.12.2026“

export const fullAddress = `${event.address.street}, ${event.address.zip} ${event.address.city}`;
