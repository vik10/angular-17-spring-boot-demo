## What and why
The tutorial landing view at `/tutorials` now shows "Good evening" from 19:00 IST onward and "Good morning" before 19:00 IST. This implements ZF-18 per [docs/specs/ZF-18.md](../../docs/specs/ZF-18.md).

## What changed
- R1/R2: Added an initialization greeting to `TutorialsListComponent`, with the `Good evening`/`Good morning` 19:00 IST boundary.
- R3: Added an IST hour calculation with `Intl.DateTimeFormat` using `timeZone: 'Asia/Kolkata'`, independent of the browser-local timezone.
- AC1-AC8: Added boundary, timezone, DOM rendering, and exactly-one-greeting unit coverage.

## How it was checked
| Acceptance criterion | Check | Result |
|---|---|---|
| AC1-AC4 | 19:00, 23:59, 18:59, and 00:00 IST greeting tests | Pass |
| AC5 | Browser timezone differs from IST while the IST evening greeting is asserted | Pass |
| AC6-AC7 | Fixed 18:59 and 19:00 IST DOM rendering tests | Pass |
| AC8 | Morning and evening fixtures assert one `h1` and no combined greeting text | Pass |
| R1-R3 | Focused verification suite | 14/14 pass |
| Full Angular suite | Full component test suite | 17/17 pass |
| Build | Development Angular build | Pass; no build errors |

## Review notes
Review focus: the greeting calculation and the 19:00 boundary in `tutorials-list.component.ts`, plus exact heading rendering in `tutorials-list.component.html`.

The greeting is computed once when the component initializes. No dynamic refresh behavior was added, consistent with the spec.

## Flags
No unproven acceptance criteria or verification findings remain.

No PR was created or pushed. A source/ticket URL was not provided. No `CHANGELOG.md` exists in the repository, so no changelog entry was added.

Work item: ZF-18 · Source: docs/specs/ZF-18.md · Branch: zerovity/zf-18-angular-fe-add-a-good-evening-me · PR: Not created
