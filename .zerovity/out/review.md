# Review: ZF-8

## Summary

Escalate. The welcome text and responsive styling are present on the `/tutorials` component, and the production build passes. Verification is blocked by the missing approved spec file and the Angular unit suite is failing.

## Findings

| Severity | File | Line | Finding | Fix |
|---|---|---:|---|---|
| High | `docs/specs/ZF-8.md` | — | The approved source-of-truth spec is absent from the repository, despite the review request naming it. | Restore `docs/specs/ZF-8.md` or provide the approved specification before final acceptance. |
| High | `angular-17-client/src/app/components/tutorial-details/tutorial-details.component.spec.ts` | 11 | Unit configuration does not provide `TutorialService` or `HttpClient`; the suite fails with `NullInjectorError: No provider for HttpClient`. | Add an `HttpClientTestingModule`/mock provider or provide the service through a valid test provider. |
| High | `angular-17-client/src/app/services/tutorial.service.spec.ts` | 9 | `TestBed` creates the real `TutorialService` without an `HttpClient` provider; the suite fails with `NullInjectorError`. | Configure `HttpClientTestingModule` or a mocked `HttpClient` provider. |
| High | `angular-17-client/src/app/components/add-tutorial/add-tutorial.component.spec.ts` | 11 | Unit configuration omits `HttpClient` required by `TutorialService`; the suite fails with `NullInjectorError`. | Add a valid test provider for `TutorialService` or `HttpClient`. |
| High | `angular-17-client/src/app/app.component.spec.ts` | 26, 33 | Two stale AppComponent assertions fail: `title` is `Angular 17 Crud example`, and no `h1` exists for the old title text. | Update or replace these obsolete assertions to match the actual AppComponent template and title. |
| Medium | `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.spec.ts` | 33 | The welcome-text test does not verify desktop/mobile rendering or placement below the navbar header. | Add assertions for exact text and DOM placement, plus viewport/layout coverage if the test environment supports it. |

## Criteria Status

| Criterion | Status | Evidence |
|---|---|---|
| Display exact welcome text | Proven | `tutorials-list.component.html:1` contains the exact text; component test at `tutorials-list.component.spec.ts:33` passes. |
| Position below header | Not proven | The element is first in the `/tutorials` component template, below the shared navbar in rendered DOM, but there is no placement assertion. |
| Visible on desktop/mobile | Not proven | CSS uses `clamp()` and `overflow-wrap: anywhere`, but no desktop/mobile test or viewport check exists. |
| `/tutorials` is landing route | Proven from routing code | `app-routing.module.ts` redirects `/` to `tutorials` and `/tutorials` renders `TutorialsListComponent`. |
| Login functionality unchanged | No login code present in diff | The implementation diff only changes tutorials list HTML/CSS/spec. |
| Application build succeeds | Proven | `npm run build` completed successfully, with only existing bundle-budget and CSS pseudo-class warnings. |

## Test Run

`npm test -- --watch=false --browsers=ChromeHeadless`: 9 executed, 4 passed, 5 failed.
