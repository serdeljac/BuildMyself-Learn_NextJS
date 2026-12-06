# MarketMap Build Guide (local copy)

The step-by-step guide for learning Next.js, from your first page to
intermediate, by building MarketMap: a farmers' market guide for Metro
Vancouver. 59 steps in 14 phases, from installing the tools to a live demo
and interview practice. The companion to the RouteDesk guide, which covers
React, Express and REST.

## Open it

Double-click `index.html`. It opens in your browser with no server and no
install. The font loads from Google Fonts, so it looks plainer offline, but
everything still works.

## Files

| File | What it holds |
|---|---|
| `index.html` | The whole guide: every phase, step and code example |
| `styles.css` | Layout, light and dark colours, the route line |
| `guide.js` | Step ticks, the progress bar, the "Next" link, Copy buttons |

## Your ticks

Ticked steps are saved in the browser you use (localStorage key
`marketmap-guide-v1`), separately from the RouteDesk guide's ticks.

## What it was written for

Next.js 16.5 with Cache Components on (the default for new apps), Better Auth
1.7 and Drizzle ORM, checked against their docs on 5 December 2026. When a
command or option doesn't match, the library's own docs win.

## Keep it private

The guide refers to your skill-levels file, your portfolio and your GitHub
account, so keep it out of public repos, as with the RouteDesk guide.
