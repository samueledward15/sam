import type { StaticImageData } from "next/image";

import chalkboard from "../../public/desk/chalkboard.webp";
import bulb from "../../public/desk/bulb.webp";
import sam from "../../public/desk/sam.webp";
import mic from "../../public/desk/mic.webp";
import blueprint from "../../public/desk/blueprint.webp";
import books from "../../public/desk/books.webp";
import lamp from "../../public/desk/lamp.webp";
import laptop from "../../public/desk/laptop.webp";
import jar from "../../public/desk/jar.webp";

// The clay objects, imported once so every page gets sized, responsive images (no pixelation).
export const PIECES: Record<string, StaticImageData> = { chalkboard, bulb, sam, mic, blueprint, books, lamp, laptop, jar };

// "/desk/lamp.webp" -> "lamp"
export const pieceId = (path: string) => path.split("/").pop()!.replace(/\.\w+$/, "");
