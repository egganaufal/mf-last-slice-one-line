# Last Slice, One Line

Entry for the make.fun bounty
`u-adzinsyariif-last-slice-one-line-12be72c5` — write ONE line in the voice
of the last slice of pizza left in the box that nobody took. Cap 140
characters; a judge model compares entries pairwise.

## The line

> They saved me for later — then ordered a whole new pizza for later.

67 characters. The slice wasn't forgotten — it was out-ordered: "saved for
later" turns out to mean "replaced by a whole new pizza".

## How to run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (creating `/output` if needed).
The program is deterministic and writes exactly the line above, with no
trailing newline, so the output is 67 characters of UTF-8 text.
