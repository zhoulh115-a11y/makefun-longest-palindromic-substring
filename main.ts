import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Longest palindromic substring length via Manacher's algorithm, O(n) per
// line. Characters are printable ASCII, so one char is one byte and plain
// string indexing compares exactly what the brief asks for.
function longestPal(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;
  // Odd-length palindromes: d1[i] is the radius count centred at i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best; // the whole line is already a palindrome
  // Even-length palindromes: d2[i] is the radius centred between i-1 and i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const text = readFileSync(join(inDir, name), "utf8");
const lines = text.split("\n");
// The file ends with LF, so the piece after the last LF is not a line.
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const answers = lines.map((line) => String(longestPal(line)));
mkdirSync(outDir, { recursive: true });
const outId = name.endsWith(".in") ? name.slice(0, -3) : name;
writeFileSync(join(outDir, outId + ".out"), answers.join("\n") + "\n");
