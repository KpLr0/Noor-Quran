import fs from "node:fs/promises";
import path from "node:path";

const revision = "89fa27a";
const base = `https://huggingface.co/Abdou/quran-asr-small/resolve/${revision}/`;
const output = path.resolve("assets/asr");
await fs.mkdir(output, { recursive: true });
async function download(name) {
  const target = path.join(output, name);
  try {
    const stat = await fs.stat(target);
    if (stat.size > 100) return;
  } catch {}
  for (let attempt = 0; attempt < 6; attempt++) {
    const response = await fetch(base + name);
    if (response.ok) {
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length < 100) throw new Error(`Downloaded ${name} is too small`);
      await fs.writeFile(target, bytes);
      console.log(`Downloaded offline recitation model: ${name} (${bytes.length} bytes)`);
      return;
    }
    if (response.status < 500 && response.status !== 429) {
      throw new Error(`Could not download ${name}: HTTP ${response.status}`);
    }
    await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
  }
  throw new Error(`Could not download ${name} after retries`);
}
await Promise.all(["model.int8.onnx", "tokens.txt", "LICENSE"].map(download));
