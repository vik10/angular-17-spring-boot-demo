# ZF-18 Verification Review

## Summary

The implementation matches the IST greeting behavior and places the greeting in the tutorial landing component. All nine TutorialsListComponent tests pass, including the fixed IST boundary and DOM cases.

The full Angular suite is not green: 5 tests fail, while 11 pass. The ZF-18 targeted suite passes 9/9. The full-suite failures are in unchanged baseline tests.

## Recommendation

**revise**

## Findings

| Severity | File | Line | Finding | Required fix |
|---|---|---:|---|---|
| medium | `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.spec.ts` | 142 | AC8 does not reinitialize the component for the two fixed times. The first `fixture.detectChanges()` runs `ngOnInit`; changing the mocked date and calling `detectChanges()` again leaves the same greeting unchanged. | Recreate the fixture/component for each fixed case or use separate parameterized tests that initialize a fresh component after setting each mocked date. |
| medium | `angular-17-client/src/app/app.component.spec.ts` | 26 | The full suite reports the app title is `"Angular 17 Crud example"` while the stale baseline test expects `"angular-17-crud"`. | Align the app title implementation and tests or update the stale test to the intended application title. |
| medium | `angular-17-client/src/app/app.component.spec.ts` | 33 | The full suite reports the app does not render the baseline `"Hello, angular-17-crud"` heading. | Align the rendered heading and test, or update/remove the stale title-rendering expectation. |
| medium | `angular-17-client/src/app/services/tutorial.service.spec.ts` | 7 | The full suite fails because `TutorialService` has no `HttpClient` provider in its TestBed configuration. | Provide `HttpClientTestingModule` or an appropriate HttpClient provider in the service and component tests. |

## Acceptance Criteria

| Criterion | Status | Evidence |
|---|---|---|
| AC1 19:00 IST | pass | Targeted test expects and receives `"Good evening"` |
| AC2 23:59 IST | pass | Targeted test expects and receives `"Good evening"` |
| AC3 18:59 IST | pass | Targeted test expects and receives `"Good morning"` |
| AC4 00:00 IST | pass | Targeted test expects and receives `"Good morning"` |
| AC5 browser timezone independence | pass | Targeted test confirms Los Angeles hour differs and receives IST evening |
| AC6 DOM morning | pass | Targeted DOM test passes |
| AC7 DOM evening | pass | Targeted DOM test passes |
| AC8 exactly one greeting | partial | Separate DOM tests prove only one greeting; the AC8 loop is weak because it reuses one fixture and does not re-run initialization for the second time |
| R1/R2/R3 implementation | pass | Component uses `Asia/Kolkata`, the 19-hour boundary, and renders `greeting` at the top of the tutorial view |

## Test and Build Evidence

- `cd angular-17-client && npm test -- --watch=false --browsers=ChromeHeadless --include='src/app/components/tutorials-list/tutorials-list.component.spec.ts'`: 9/9 passed.
- `cd angular-17-client && npm test -- --watch=false --browsers=ChromeHeadless`: 11 passed, 5 failed.
- `cd angular-17-client && npm run build`: passed with existing bundle-budget and CSS warnings.
