// The apps shown at /apps/<slug>. All of them share one page layout: src/components/AppCase.tsx.
// Screenshots live in /public/work/<slug>, 804 x 1748, taken with sample data only.
// To add an app: one entry here + content/apps/<slug>.mdx with `layout: app` + its cover (logo and three screens).

export type Shot = { img: string; title: string; line: string; alt: string };
export type AppCaseData = {
  title: string;
  intro: string;
  status: { title: string; line: string; link?: { label: string; url: string } };
  specs: [string, string][];
  screens: { heading: string; shots: Shot[] };
  notes: { heading: string; rows: [string, string][] };
  more?: { heading: string; shots: Shot[] };
  footnote: string;
};

export const apps: Record<string, AppCaseData> = {
  veracare: {
    title: "Veracare",
    intro: "Veracare is a medical discount card that lives on your phone. Members in Jordan find a hospital, clinic, lab or pharmacy, show a QR code, and pay less. The partners get their own portal to scan cards and manage offers.",
    // When the full version ships: update this status and the screenshots
    status: { title: "This is the MVP", line: "The main screens are designed and clickable, and we are still building. This page will be updated when the full version is ready." },
    specs: [["Type", "Mobile app, client work"], ["Role", "Designer, with some AI-assisted code"], ["For", "Members and clinics in Jordan"], ["Languages", "Arabic and English"]],
    screens: {
      heading: "From search to discount",
      shots: [
        { img: "home-en", title: "Find care nearby", line: "Offers first, then every service one tap away: hospitals, labs, pharmacies, clinics and more.", alt: "Home screen with search, the latest offers and a grid of medical services" },
        { img: "card-en", title: "Show the card", line: "The membership is a QR code. The member shows it at the desk and gets the discount.", alt: "Membership card screen with a QR code, member number and upcoming appointments" },
        { img: "dash-en", title: "The partner's side", line: "Hospitals and clinics scan the card, then follow their visits, offers and ratings.", alt: "Partner dashboard with visits, QR scans, member discounts and rating for the day" },
      ],
    },
    notes: {
      heading: "Design decisions",
      rows: [
        ["One colour means savings", "Teal is kept for discounts, money saved and good news, so it is easy to spot."],
        ["Status is written, not only coloured", "Active, confirmed, under review: the word is always there."],
        ["Offers are reviewed before they go live", "A partner sends an offer, and an admin approves it or returns it with a reason."],
        ["One design system behind every screen", "Colours, type, spacing and components are shared by the member app, the partner portal and the admin panel."],
      ],
    },
    more: {
      heading: "Two languages, two themes",
      shots: [
        { img: "welcome", title: "Welcome", line: "What the app does, in one picture.", alt: "Arabic welcome screen with the Veracare logo inside a ring of medical services" },
        { img: "home-ar", title: "Arabic first", line: "Designed right to left, then mirrored for English.", alt: "The home screen in Arabic, laid out right to left" },
        { img: "home-dark", title: "Dark mode", line: "The same screen, for tired eyes.", alt: "The Arabic home screen in dark mode" },
      ],
    },
    footnote: "Veracare belongs to its owner and is shown here as client work. Every member, partner and number in the screens is sample data.",
  },

  siou: {
    title: "Siou",
    intro: "Siou means star in Coptic. It gives young people one verse a day from the readings of the Coptic Orthodox Church, and turns learning it by heart into a short game.",
    status: { title: "Live and free", line: "It opens in the browser, can be added to the home screen, and works without internet.", link: { label: "Open Siou", url: "https://siou.samueledward.com" } },
    specs: [["Type", "Web app, by Siraj"], ["Role", "Designer and builder"], ["For", "Coptic youth, 15 to 30"], ["Language", "Egyptian Arabic"]],
    screens: {
      heading: "A verse, a feeling, a star",
      shots: [
        { img: "game", title: "Learn the verse", line: "Four steps: fill the gaps, order the words, first letters, then write it all from memory.", alt: "The verse of the day above four memorising stages, the first one open" },
        { img: "feel", title: "How do you feel?", line: "Move the slider until the flame looks like you, and get a psalm that speaks to it.", alt: "A smiling flame character with a slider from upset to happy" },
        { img: "sky", title: "Light your sky", line: "Each verse you learn lights a star, and days in a row draw a constellation.", alt: "A night sky for the Coptic month with gold stars joined by dotted lines" },
      ],
    },
    notes: {
      heading: "Also inside",
      rows: [
        ["Today's readings", "The Church readings and saints of the day, by the Coptic calendar."],
        ["The Agpeya", "The prayers of the hours, ready to read on the phone."],
        ["Coptic art", "Old icons, textiles and ivories from museum collections, each with its story."],
        ["Private by design", "Your stars and notes about how you feel stay on your own phone."],
      ],
    },
    footnote: "Siou is part of Siraj, my brand for Coptic youth. The stars in the screens are sample data.",
  },

  samwill: {
    title: "Samwill",
    intro: "One calm place for a whole life. Tasks, habits, reading and the small daily things usually live in five different apps. Samwill puts them on one screen that takes a few seconds to check.",
    status: { title: "A private app", line: "I built it for myself and use it every day, so there is no public link. What you see here is the idea." },
    specs: [["Type", "Personal web app"], ["Role", "Designer and builder"], ["For", "Me, for now"], ["Language", "English, with Arabic content"]],
    screens: {
      heading: "The day, on one screen",
      shots: [
        { img: "today", title: "Today", line: "Four rings show how the day is going. Every tile opens the full page behind it.", alt: "Today screen with four progress rings and tiles for tasks, habits, water and journal" },
        { img: "habits", title: "Habits", line: "Grouped by morning, day and evening, with the week at a glance.", alt: "Habits screen with routines grouped by time of day and dots for each day of the week" },
        { img: "books", title: "Books", line: "A small daily goal, the book on the table, and what comes next.", alt: "Books screen with reading goals, the current book and a want to read shelf" },
      ],
    },
    notes: {
      heading: "The idea behind it",
      rows: [
        ["Home stays simple", "Details appear only when you tap for them."],
        ["Calm colours", "Soft tints on white, and a palette that started from the clothes I wear."],
        ["Rings, not lists", "Progress is a shape you read in a second."],
      ],
    },
    footnote: "Every task, habit and book in the screens is sample data.",
  },
};
