// Every object on the desk opens one section.
// Adding a section = one entry here (+ an object in Desk.tsx).

export type Section = {
  slug: string;
  part: string; // blueprint part number shown in labels
  title: string;
  object: string; // what it is on the desk
  blurb: string;
  tint: string; // card fill
  piece: string; // its clay object, in /public/desk
  ar: { title: string; object: string; blurb: string };
};

export const sections: Section[] = [
  { slug: "engineering", part: "01", title: "Engineering", object: "Blueprint + ruler", blurb: "Water networks, 8 workshops on site, and tools I build with AI for the slow parts of the job.", tint: "#DCE8F5", piece: "/desk/blueprint.webp", ar: { title: "الهندسة", object: "بلوبرنت ومسطرة", blurb: "شبكات مياه، و8 ورش في الموقع، وأدوات بعملها بالذكاء الاصطناعي للحاجات اللي بتاخد وقت." } },
  { slug: "content", part: "02", title: "Content", object: "Microphone", blurb: "Z-Youtubian, videos, photography and editing.", tint: "#E4EFEA", piece: "/desk/mic.webp", ar: { title: "المحتوى", object: "مايك", blurb: "اليوتيوبي، والفيديو، والتصوير والمونتاج." } },
  { slug: "siraj", part: "03", title: "Siraj", object: "Oil lamp", blurb: "Coptic Orthodox content, printables and apps for youth.", tint: "#FBE7C6", piece: "/desk/lamp.webp", ar: { title: "سراج", object: "سراج زيت", blurb: "محتوى قبطي أرثوذكسي، ومطبوعات وتطبيقات للشباب." } },
  { slug: "apps", part: "04", title: "Apps", object: "Laptop", blurb: "Apps I design and build, from the first idea to the last screen.", tint: "#E3EAF2", piece: "/desk/laptop.webp", ar: { title: "التطبيقات", object: "لابتوب", blurb: "تطبيقات بصمّمها وببنيها، من أول فكرة لآخر شاشة." } },
  { slug: "finance", part: "05", title: "Financial Literacy", object: "Coin jar", blurb: "A course to fix financial illiteracy in Egypt.", tint: "#F3E8CF", piece: "/desk/jar.webp", ar: { title: "الثقافة المالية", object: "حصالة", blurb: "كورس عشان نحل مشكلة الأمية المالية في مصر." } },
  { slug: "teaching", part: "06", title: "Teaching", object: "Chalkboard", blurb: "Ten years of teaching, Comnt Academy and BeOoiniy.", tint: "#DDE9DF", piece: "/desk/chalkboard.webp", ar: { title: "التدريس", object: "سبورة", blurb: "عشر سنين تدريس، ومعاهم Comnt و BeOoiniy." } },
  { slug: "research", part: "07", title: "Studies & Research", object: "Books", blurb: "Papers, studies and deep dives — engineering, history and everything I research.", tint: "#F1DCD6", piece: "/desk/books.webp", ar: { title: "دراسات وأبحاث", object: "كتب", blurb: "أبحاث ودراسات وغوص في التفاصيل — هندسة وتاريخ وكل حاجة ببحث فيها." } },
  { slug: "ideas", part: "08", title: "Ideas", object: "Light bulb", blurb: "Notes, essays and things I'm thinking about.", tint: "#FBF0C9", piece: "/desk/bulb.webp", ar: { title: "الأفكار", object: "لمبة", blurb: "ملاحظات ومقالات وحاجات بفكر فيها." } },
];

export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
