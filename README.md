# Cutest Cat Photo Contest — entry

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/Bradestudio/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/Bradestudio/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Entry for the make.fun bounty
[`u-mfnakmal-cutest-cat-photo-contest-a8f65d39`](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
($2 pool, 5 paid places).

## The picture

A tiny ginger tabby kitten peeking out of a cardboard box, front paws on the
rim, one ear flopped, huge amber eyes looking straight at the camera in warm
golden-hour light. An original illustration-style portrait made for this
bounty — the rules allow a photo, a drawing, or an illustration, and the
judge weighs cuteness first, then charm of the moment, picture quality,
originality, and warmth.

- `entry.png` — the picture: 1024×683, 808,196 bytes (gate: PNG/JPEG,
  ≤1 MiB, ≤1024×1024)

## The program

`main.ts` (Node 22+, standard library only) validates the picture against
the gate limits and copies it to `/output/entry.png`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits non-zero with a message on stderr if the picture is not a PNG,
is over 1 MiB, or is larger than 1024×1024 — so a bad picture is caught
locally, before submission, instead of being refused by the gate.

## License

MIT — see `LICENSE`.
