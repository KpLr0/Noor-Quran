import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve("node_modules/@sherpaw/vad-asr");
const output = path.resolve("dist/prebuilt");
await fs.mkdir(output, { recursive: true });
async function findWasm(dir) {
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      const found = await findWasm(full);
      if (found) return found;
    } else if (item.name === "vad-asr.wasm") {
      return full;
    }
  }
  return null;
}
const wasm = await findWasm(root);
if (!wasm) throw new Error("Offline recognition WebAssembly runtime missing");
await fs.copyFile(wasm, path.join(output, "vad-asr.wasm"));
console.log("Bundled offline recognition WebAssembly runtime");
