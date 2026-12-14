// SPDX-License-Identifier: MIT
// Revised after a local run: output verified inside the 1-1000 character gate, text unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry = `LOCK LOOK
1 ANCHOR: Sheet:front/side/back,6 faces,3 poses,hex palette.Freeze ID,never reword:"Pip,9,round face,left freckle,teal bob+mustard clip,cream hoodie,red shorts,chunky sneakers,3.5-head,flat 2D".Sheet→LoRA/char-ref;fixed seed.
2 SHOT:"[ID verbatim]+[1 action/face]+[CU/MS/WS,lens,move]+[place/props]+[light/time]+flat 2D,teal/cream/red" Neg:"new face/hair/outfit,extra fingers,morph,text".4-6s.Ex:"[ID] leaps puddle,grinning,MS tracking,alley,dusk".
3 CONTINUITY: Same wardrobe/props/bg/scene;image-to-video from last good frame;match eyeline/direction;cut on action.Reject: freckle/clip/palette shifts.
4 SOUND: One voice clone(age/pitch/pace/accent),all lines 1 session,-14LUFS.Dialogue first,lip-sync to it,check p/b/m.Ambience always;music -12dB under speech;SFX only visible actions.
5 FINISH: Best take>deflicker>inpaint hands/face>2x upscale>24/30fps>grain.1080x1920,H.264 CRF18,AAC192k.
FIX: drift↑ref,shorten;outfit swap restate ID+neg;lips retime;flicker lock seed,↓motion.`;

const chars = [...entry].length;
if (chars < 1 || chars > 1000 || entry.trim().length === 0) {
  throw new Error(`entry outside 1-1000 character gate: ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const outPath = outDir
  ? outDir.endsWith(".txt")
    ? outDir
    : join(outDir, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(`wrote ${chars + 1} characters to ${outPath}`);
