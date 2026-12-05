# news-image-2026-12-05

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/truongdx-hd/news-image-2026-12-05/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/truongdx-hd/news-image-2026-12-05/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

The world's news of **Saturday 5 December 2026** in one 1024x1024 picture: 37 stories, 15 of them illustrated, with a map and a confidence label on every story (confirmed / official / reported / claim).

- `data/stories.json`: every story with its headline, status and source link
- `build.mjs`: writes `page.html` (HTML + inline SVG art and map) from the data
- `render.sh`: rebuilds `entry.png` with headless Chrome
- `main.ts`: copies `entry.png` to `$MAKEFUN_OUTPUT_DIR` (default `/output`)

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
