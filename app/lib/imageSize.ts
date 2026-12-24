import fs from "node:fs";
import path from "node:path";

/** Reads width and height from a PNG in /public, so pages can reserve the right space. */
export function getPublicPngSize(src: string): { width: number; height: number } {
  const file = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
  const header = Buffer.alloc(24);
  const handle = fs.openSync(file, "r");
  try {
    fs.readSync(handle, header, 0, 24, 0);
  } finally {
    fs.closeSync(handle);
  }
  if (header.toString("latin1", 1, 4) !== "PNG") {
    throw new Error(`${src} is not a PNG file`);
  }
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}
