import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve("node_modules/@sherpaw/vad-asr");
const output = path.resolve("assets/asr-runtime");
await fs.mkdir(output, { recursive: true });
async function walk(dir) {
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) await walk(full);
    else if (item.name === "vad-asr.wasm" || item.name === "vad-asr.js") {
      await fs.copyFile(full, path.join(output, item.name));
      console.log("Bundled offline recognition runtime:", item.name);
    }
  }
}
await walk(root);
for (const name of ["vad-asr.js", "vad-asr.wasm"]) {
  const stat = await fs.stat(path.join(output, name)).catch(() => null);
  if (!stat?.size) throw new Error(`Offline recognition runtime missing: ${name}`);
}
