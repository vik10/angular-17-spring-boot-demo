# Triage

## Summary

Add the fixed text `Good evening` to the Angular application header for the landing-page experience, without changing the brand or navigation, and add test coverage. The ticket is feature-sized, but the repository does not match the ticket's protected-authenticated-header assumptions.

## Evidence

- Jira `AD-8`: https://vikbishnoi29.atlassian.net/browse/AD-8 — fixed `Good evening` header message; preserve brand, user name, and logout.
- Linked issue `AD-6` is described in `.zerovity/context/CONTEXT.md:28-29` and repeats the fixed welcome, protected landing page, and preserved header controls.
- `.zerovity/context/CONTEXT.md:1-31` supplies the factory coding standards and the ticket context.
- `angular-17-client/src/app/app.component.html:1-13` contains the only application header: brand `bezKoder`, `Tutorials`, and `Add`; it has no authentication state, user name, logout, or protected route.
- `angular-17-client/src/app/app-routing.module.ts:6-10` redirects `/` to public CRUD routes; no protected landing route or guard is present.
- `angular-17-client/src/app/app.component.spec.ts:4-34` tests the app component and requires updates for the header text.
- Repository baseline: `cd angular-17-client && npm test -- --watch=false --browsers=ChromeHeadless` — 6 failures / 2 successes; three tutorial specs lack `HttpClient` providers and two stale app-title assertions do not match the component/template.

## Complexity and risk

- **Complexity: S** — the direct change is confined to the root Angular component/template and its unit test, unless authentication controls are missing and must be introduced.
- **Risk: low** — informational UI text only; no auth, payments, personal data, migration, or public API behavior is specified.

## Gaps

- The repository has no account controls or protected landing route, so it is unclear whether `Good evening` should be added only to the current navbar or whether account/logout behavior must be added first.
- The exact placement and styling of the message are not stated, so the ticket should confirm the intended position in the existing navbar.
- The linked Jira/AD-6 ticket text is truncated after “logout” in the available context, preventing verification of any remaining acceptance or out-of-scope rules.

## Recommendation

Pause implementation until the navbar-versus-auth scope is answered. If adding only fixed text to the existing navbar is confirmed, a short spec is sufficient; use `skipSpec: false` because the repository/auth mismatch is a real gap.
