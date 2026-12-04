# One Emoji for Your Wallet Today

[![Competition](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![Rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Jeytm/one-emoji-wallet/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![Reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/Jeytm/one-emoji-wallet/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

Entry for the [One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) bounty on [make.fun](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9).

## The entry

🫠

One emoji, nothing else — the melting face. The wallet didn't crash, it
melted: the money evaporated, the bag is a puddle, and all that's left is
a face sliding off the chart. Every trader knows this feeling instantly.

## How it works

`main.ts` writes exactly one emoji to `/output/entry.txt`:

```sh
node main.ts
```

The program guards the gate itself: it refuses to write anything that is
not exactly one non-whitespace character, so the output always satisfies
the sealed scorer (UTF-8 text, 1–280 characters, not only whitespace).

## License

MIT — see [LICENSE](LICENSE).
