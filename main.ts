import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const entryFolder = dirname(fileURLToPath(import.meta.url));
const pictureToShip = resolve(entryFolder, "entry.png");
const targetFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shippedPicture = resolve(targetFolder, "entry.png");

if (!existsSync(pictureToShip)) {
  throw new Error(`Cannot find robot baking picture at ${pictureToShip}`);
}

mkdirSync(targetFolder, { recursive: true });
copyFileSync(pictureToShip, shippedPicture);

const copiedSize = statSync(shippedPicture).size;
console.log(`Robot baking picture copied to ${shippedPicture} (${copiedSize} bytes)`);
