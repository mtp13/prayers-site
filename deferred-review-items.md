# Deferred Review Items

Findings raised by the automated PR review (MiniMax via OpenCode) and user
feedback that are tracked across PRs. Each item lists where it came from, its
status, why it was deferred, and what to do about it.

---

## PR #18 — Deferred Items (Future Consideration)

### Deployment

#### D-1 — Branches cut before the deploy rule still create previews

- **Where:** `vercel.json` (`git.deploymentEnabled`).
- **Status:** Deferred (accepted behaviour).
- **Impact:** The rule is read from each branch's own `vercel.json`, so any
  branch pushed before PR #18 landed keeps creating preview deployments
  until it is rebased onto `master` or deleted. Each one counts against the
  Hobby plan's 100 deployments/day.
- **Do:** Rebase or delete any long-lived branches that predate PR #18.

#### D-2 — CLI deploys and deploy hooks still count

- **Where:** `vercel.json` (`git.deploymentEnabled`).
- **Status:** Deferred (accepted behaviour).
- **Impact:** The rule only blocks Git-triggered deployments. A manual
  `vercel --prod` or a deploy hook still consumes the daily budget, and this
  project has no deploy hooks configured.
- **Do:** Count CLI deploys and hooks against the budget by hand.

---

## PR #34 — Deferred Items (Artwork Commentary Review)

### Artwork commentary

#### D-3 — Richer commentary source for *Christ in the Temple* (Hofmann, 1881)

- **Where:** `src/lib/mystery-artwork.ts` (`finding_in_the_temple`).
- **Status:** Deferred.
- **Impact:** Only 2 brief notes are currently included from `bible.gallery`,
  compared to 3 visual/theological notes on the other 19 mysteries.
- **Do:** Replace with a longer published Catholic/art-history commentary when
  a suitable HTTP 200 source is found.

#### D-4 — Duplicate info-icon SVG in `MysteryArtwork.astro`

- **Where:** `src/components/MysteryArtwork.astro`.
- **Status:** Deferred (minor).
- **Impact:** The 15-line circled `i` `<svg>` is repeated between the inline
  and dialog toggle buttons.
- **Do:** Extract to a tiny shared component if another toggle reuses it.
