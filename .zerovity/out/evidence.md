| AC | Check | Result | File |
|---|---|---|---|
| AC1 — Show welcome message on `/tutorials` below the header and keep it visible across desktop/mobile widths | `npm test -- --watch=false --include=src/app/components/tutorials-list/tutorials-list.component.spec.ts` | Pass — component test confirms the exact welcome text renders on the landing component; responsive font sizing and wrapping are set in its CSS | `.zerovity/out/validation.log` |
| AC1 — Preserve login behavior and build successfully | `npm run build` | Pass — production Angular build completed; no login or routing files changed | `.zerovity/out/validation.log` |
| Full repository tests | `npm test -- --watch=false` | Fail — 4 of 9 passed; 5 failures are in untouched AppComponent, TutorialService, AddTutorialComponent, and TutorialDetailsComponent tests | `.zerovity/out/validation.log` |

Formal spec note: `docs/specs/ZF-8.md` is absent. This implementation follows the explicit work-item request and the recorded decision that `/tutorials` is the landing route.

Diff summary: 6 files changed, 118 insertions, 22 deletions. Paths: `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.html`, `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.css`, `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.spec.ts`, `.zerovity/out/result.json`, `.zerovity/out/evidence.md`, `.zerovity/out/validation.log`.
