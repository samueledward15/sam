// Every object on the desk opens one section.
// Adding a section = one entry here (+ an object in Desk.tsx).

export type Section = {
  slug: string;
  part: string; // blueprint part number shown in labels
  title: string;
  object: string; // what it is on the desk
  blurb: string;
  tint: string; // card fill
};

export const sections: Section[] = [
  { slug: "engineering", part: "01", title: "Engineering", object: "Blueprint + ruler", blurb: "Water networks, site work, and AutoCAD driven by AI.", tint: "#DCE8F5" },
  { slug: "content", part: "02", title: "Content", object: "Microphone", blurb: "The Youtubian, videos, photography and editing.", tint: "#E4EFEA" },
  { slug: "siraj", part: "03", title: "Siraj", object: "Oil lamp", blurb: "Coptic Orthodox content, printables and apps for youth.", tint: "#FBE7C6" },
  { slug: "apps", part: "04", title: "Apps", object: "Laptop", blurb: "Samwill, the Clerical College study app, Seo and more.", tint: "#E3EAF2" },
  { slug: "finance", part: "05", title: "Financial Literacy", object: "Coin jar", blurb: "A course to fix financial illiteracy in Egypt.", tint: "#F3E8CF" },
  { slug: "teaching", part: "06", title: "Teaching", object: "Chalkboard", blurb: "Ten years of teaching, and BeOoiniy.", tint: "#DDE9DF" },
  { slug: "history", part: "07", title: "Church History", object: "Books", blurb: "Master's research at the Clerical College, Alexandria.", tint: "#F1DCD6" },
  { slug: "ideas", part: "08", title: "Ideas", object: "Light bulb", blurb: "Notes, essays and things I'm thinking about.", tint: "#FBF0C9" },
];

export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
