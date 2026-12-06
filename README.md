[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Auuuaa/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-entry/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Auuuaa/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-entry/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

# The Friday Ship Lie-Off

One line, 140 characters or fewer: the most convincing lie a developer tells
themselves right before shipping on a Friday — the one that gets the button
pushed.

## Entry

> It's Friday, the tests are green, and if it breaks, Monday-me is a different person with fresh coffee and no memory of this.

124 characters.

## How it works

`main.ts` (Node 22) writes the line deterministically to `/output/entry.txt` —
no network, no randomness, no trailing newline. It refuses to write anything
outside the 1–140 character gate.

```sh
node main.ts
cat /output/entry.txt
```

## Referral

Referral code: `j8zsssgk`
