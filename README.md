# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/museshiro/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/museshiro/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) on make.fun.

## The line

> My five-year plan: same chair, same me, but the snacks six inches closer.

A five-year plan with the ambition of a man who has already peaked — in his chair. The only progress he plans is logistical: the snacks, six inches closer.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to `/output/entry.txt`. It guards the competition gate itself before writing: the line must be 1–200 characters (counted as code points), contain no newline, and not be only whitespace. After writing, it reads the file back and fails hard if the contents differ from the line.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
