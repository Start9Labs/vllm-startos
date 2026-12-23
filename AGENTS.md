# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't cache a `cpu`/`0GB` hardware detection.** It is the "everything failed" sentinel; caching it leaves every preset disabled in the Set Model form until the process restarts.
- **Keep `credentials.json` on the `public` volume and `apiHostId`/`apiPort` exported from `startos/utils.ts`.** Open WebUI mounts the one and imports the others from this repo's `next` branch.
