# Battlefront save builder

A browser app that opens, creates, edits, and downloads Galactic Conquest saves for Star Wars
Battlefront (2004).

Your files never leave the browser. The app has no server, and its security policy blocks the page
from sending requests.

**Status:** being built. The save format comes from the original
[Python tool ↗](https://github.com/jakegrubbs/GCGenerator_SWBF2004).

## Develop

You need [Node.js ↗](https://nodejs.org/) 26 and [pnpm ↗](https://pnpm.io/installation) 12.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium   # once: the browser the tests use
pnpm dev                                             # run the app locally
pnpm check                                           # every check; run before each commit
```

`pnpm check` runs the type checks, lints, unit tests, build, and browser tests. Installing the
packages and the test browser uses the network; the checks themselves don't.

## Layout

| Folder | Holds |
|---|---|
| `src/core/` | The save format and the campaign rules. Doesn't depend on React or the browser |
| `src/ui/` | The React interface, which uses the core |
| `e2e/` | Browser tests of the built site, at phone and desktop sizes |

## Outside services

None. The app contacts no other server.
