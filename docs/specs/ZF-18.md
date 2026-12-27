# ZF-18 Angular FE: Good-evening message on the landing page

Status: Draft

## 1. Problem and outcome

Visitors to the Angular tutorial landing view need a greeting that reflects IST time of day. At 19:00 IST and later, the landing view must show "Good evening"; before 19:00 IST, it must show "Good morning". Reviewers can verify the greeting with unit tests at the boundary and by viewing the default `/tutorials` landing route.

## 2. Scope

### In scope
- A time-of-day greeting inside the tutorial landing view at `/tutorials`.
- IST-based determination of "Good evening" and "Good morning".
- Unit coverage for the evening boundary and morning path.

### Out of scope
- Greetings in the application navigation shell or other routes.
- Refreshing or updating the greeting while the view remains open.
- Backend changes, user personalization, localization, or new dependencies.

## 3. Requirements

R1. The tutorial landing view must display "Good evening" at or after 19:00 IST.

R2. The tutorial landing view must display "Good morning" before 19:00 IST.

R3. The greeting must be based on IST, not the visitor's browser-local timezone.

## 4. Acceptance criteria

AC1 (R1). Unit test: Given a date/time of 19:00 IST, when `TutorialsListComponent` initializes, then its greeting value is exactly `"Good evening"`.

AC2 (R1). Unit test: Given a date/time of 23:59 IST, when `TutorialsListComponent` initializes, then its greeting value is exactly `"Good evening"`.

AC3 (R2). Unit test: Given a date/time of 18:59 IST, when `TutorialsListComponent` initializes, then its greeting value is exactly `"Good morning"`.

AC4 (R2). Unit test: Given a date/time of 00:00 IST, when `TutorialsListComponent` initializes, then its greeting value is exactly `"Good morning"`.

AC5 (R3). Unit test: Given a browser-local date whose local hour differs from the corresponding IST hour, when `TutorialsListComponent` initializes, then the greeting uses the IST hour and is exactly `"Good evening"` at IST 19:00 or later.

AC6 (R1/R2). DOM test: Given a browser clock fixed to 18:59 IST, when the `/tutorials` landing view renders, then the view contains the exact text `"Good morning"` and does not contain `"Good evening"`.

AC7 (R1/R2). DOM test: Given a browser clock fixed to 19:00 IST, when the `/tutorials` landing view renders, then the view contains the exact text `"Good evening"` and does not contain `"Good morning"`.

AC8 (R1/R2). Unit test: When `TutorialsListComponent` initializes in any of the fixed IST cases, then exactly one greeting is rendered and the text does not include both `"Good morning"` and `"Good evening"`.

## 5. Technical design

The change belongs in the existing tutorial landing component:
- `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.ts` will expose a greeting string derived at component initialization.
- `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.html` will render the greeting at the top of the tutorial landing view.
- `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.spec.ts` will cover the IST boundary and browser timezone independence.

The greeting is determined by the IST hour from `Intl.DateTimeFormat` configured with `timeZone: 'Asia/Kolkata'`. An hour greater than or equal to 19 selects `"Good evening"`; otherwise it selects `"Good morning"`. The existing tutorial retrieval behavior and routes remain unchanged.

## 6. Risks and open points

- No dynamic refresh behavior was specified. The greeting is computed when the landing component initializes; navigation away and back initializes it again.
- DST or timezone abbreviations are outside scope because IST is fixed to Asia/Kolkata.

## 7. Traceability

| Requirement | Acceptance criterion | Planned check |
|---|---|---|
| R1 | AC1, AC2, AC6, AC7, AC8 | `TutorialsListComponent` unit/DOM tests plus `/tutorials` render test |
| R2 | AC3, AC4, AC6, AC7, AC8 | `TutorialsListComponent` unit/DOM tests plus `/tutorials` render test |
| R3 | AC5 | `TutorialsListComponent` unit test with a non-IST browser timezone |

## 8. Tasks

- ZF-18-1: Add the IST greeting behavior and unit coverage (paths: `angular-17-client/src/app/components/tutorials-list/`)
