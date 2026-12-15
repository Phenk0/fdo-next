import { cp, mkdir } from "node:fs/promises";

const source = "node_modules/pdfjs-dist/wasm";
const destination = "public/wasm";

await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });

console.log("PDF.js WASM assets copied.");
