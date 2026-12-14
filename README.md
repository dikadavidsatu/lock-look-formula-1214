# lock-look-formula-1214

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/dikadavidsatu/lock-look-formula-1214/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/dikadavidsatu/lock-look-formula-1214/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Entry for the make.fun competition
[`u-jackxyz72-lock-the-character-lock-the-look-5384e976`](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
— "Lock the Character, Lock the Look".

## What it does

`main.ts` (Node 22, synchronous, no dependencies, no network) writes one
reusable AI-video formula to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or to
`/output/entry.txt` when that variable is unset. The text is validated
against the 1–1000 character gate before writing.

The formula is a dense, copy-paste pipeline a first-time creator can run
end to end:

1. **Anchor** — build a character reference sheet, freeze a verbatim ID
   line (face, hair, outfit, palette, proportions; worked example "Pip"),
   and feed the sheet to a LoRA / character reference with a fixed seed.
2. **Shot template** — slots for ID, one action/expression, camera,
   place/props, light/time and style, plus a negative prompt and a filled
   example shot.
3. **Continuity** — same wardrobe/props/background per scene,
   image-to-video from the last good frame, matched eyeline and direction,
   cut on action, and a reject rule for identity drift.
4. **Sound** — one cloned voice profile, all dialogue in one session at
   -14 LUFS, dialogue-first lip-sync, constant ambience, music ducked
   under speech, SFX only on visible actions.
5. **Finish + fixes** — deflicker, inpaint, 2x upscale, frame-rate
   conversion, grain, concrete export settings, and a troubleshooting
   checklist (drift, outfit swap, lip-sync, flicker).

## Run

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

New to make.fun? Join via https://make.fun/r/vyqgkf3p

## License

MIT — see [LICENSE](LICENSE).
