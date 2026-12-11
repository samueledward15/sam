// Certificates worth showing (from Samuel's Drive "Certificates" folder and LinkedIn).
// Left out on purpose: workplace security-awareness modules and general soft-skill courses.

export type Cert = { name: string; issuer: string; year: string };
export type CertGroup = { title: string; certs: Cert[] };

export const certificates: CertGroup[] = [
  {
    title: "Engineering",
    certs: [
      { name: "Hydraulics & Pneumatics", issuer: "Net3lem", year: "2025" },
      { name: "Hydraulic System Maintenance", issuer: "Net3lem", year: "2025" },
      { name: "Basic Engine Operation", issuer: "Perkins", year: "2025" },
      { name: "Bearing Basics · Lubrication Basics · Power Transmission Equipment", issuer: "SKF", year: "" },
      { name: "MATLAB · Simulink · Simscape · App Building Onramps", issuer: "MathWorks", year: "2024" },
      { name: "3D Printing: Design & Application", issuer: "almentor", year: "2025" },
    ],
  },
  {
    title: "Teaching & Research",
    certs: [
      { name: "Train the Trainers: The Complete Guide", issuer: "almentor", year: "2025" },
      { name: "Basics of Research Writing", issuer: "almentor", year: "2025" },
      { name: "Learn How to Learn", issuer: "almentor", year: "2025" },
    ],
  },
  {
    title: "Finance",
    certs: [
      { name: "Your Guide to Managing Personal Finances", issuer: "almentor", year: "2025" },
      { name: "Banking for Non-Bankers", issuer: "almentor", year: "2025" },
      { name: "Economics: Macro (101) for Life and Business", issuer: "almentor", year: "2025" },
    ],
  },
  {
    title: "Languages & Design",
    certs: [
      { name: "English — B2 (EnglishScore Core)", issuer: "British Council", year: "" },
      { name: "English — B2", issuer: "Busuu", year: "2026" },
      { name: "Adobe Photoshop", issuer: "", year: "2022" },
    ],
  },
];
