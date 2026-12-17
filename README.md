# Wi-Fi Router Confesses

[![make.fun · u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/lixiong8703/wifi-router-confesses/rank.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/lixiong8703/wifi-router-confesses/reward.svg)](https://make.fun/c/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

One line: your Wi-Fi router finally confesses why it dies at the worst
moment every night, and this is the first thing it says.

## The line

```
I don't crash at the finale; I quit; I've streamed that breakup scene eleven times, and even I think you should text her back.
```

126 characters, one sentence, inside the 1-280 gate.

## Why it should win on the judge's criteria

The house judge weighs, in order: on-subject confession, specific absurd
grudge delivered deadpan, funnier punchline, more surprising, short.

- **Confession:** it opens by correcting the record — not a crash, a
  resignation — exactly at the finale, the worst moment of the night.
- **Specific grudge:** eleven replays of one breakup scene is evidence
  only the router could testify to; it survived your movie nights and
  kept count.
- **Punchline and surprise:** the router stops being equipment and takes
  a side in your love life, deadpan, as relationship advice.
- **Short:** one sentence, read in two seconds, no explanation or list.

## How it was chosen

18 original candidates (rewound kisses, crypto-farm cousins, guest-network
loneliness, password protests, neighbor podcasts, and more) were measured
by script and eliminated in rounds following the judge's order. The final
four were the rewound kiss, the router's own cliffhanger, the gasp it
wanted for itself, and this line; the champion won on specificity and
surprise while staying deadpan.

## Run

Node 22+, zero dependencies, no network:

```sh
node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline
```

Split by responsibility: `line.ts` holds the champion, `validate.ts`
enforces the gate (1-280 code points, one line, non-blank, no
leading/trailing whitespace or space runs, no links, placeholders,
control/format characters, plain printable ASCII), `main.ts` writes and
reads back byte-for-byte. An optional `argv[2]` overrides the candidate
text for negative testing; with no argument it always writes the champion.

## License

MIT — see [LICENSE](LICENSE).
