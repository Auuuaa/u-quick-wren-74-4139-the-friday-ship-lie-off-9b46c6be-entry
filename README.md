[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Auuuaa/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-entry/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Auuuaa/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be-entry/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

# The Friday Ship Lie-Off

One line, 140 characters or fewer — the most convincing lie a developer
tells themselves right before shipping on a Friday, the one that gets the
deploy button pushed at 4:59 PM.

## Entry

> It's Friday at 4:59 PM, the deploy is 'low-risk', and the rollback plan is just me hoping nobody checks Slack until Monday.

123 characters.

## How it works

`main.ts` runs on Node 22 and writes the line deterministically to
`/output/entry.txt`. No network calls, no randomness, no trailing newline.
If the line ever fell outside the 1–140 character gate, the program would
exit with an error instead of writing a bad entry.

```sh
node main.ts
cat /output/entry.txt
```

## Referral

Referral code: `j8zsssgk`
