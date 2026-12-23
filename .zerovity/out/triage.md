## Summary

Display “Welcome to Zerovity Factory vikasssss” only on the landing route, below the navbar and responsively on desktop and mobile, without changing login behavior. The repository currently has no separate landing component and `/` redirects to `/tutorials`.

## Evidence

- `angular-17-client/src/app/app.component.html` contains the shared navbar and router outlet; there is no welcome message.
- `angular-17-client/src/app/app-routing.module.ts` redirects `/` to `tutorials`; tutorials, details, and add are the only declared routes.
- `angular-17-client/src/app/app.component.css` is empty; `angular-17-client/src/app/app.component.spec.ts` tests root component rendering.
- `angular-17-client/package.json` defines `build` and `test` scripts. No login-related code or linked tickets/documents were found in the searched repository/request.
- Code graph tools were unavailable; findings are based on direct file/search inspection.
- Human answer: the welcome message should appear only on the landing route, not every routed page.

## Complexity and risk

- **Complexity: S** — likely a small Angular layout/template and styling change with a focused component test.
- **Risk: low** — present evidence points to a UI-only change; no login implementation was found in the searched app code.

## Gaps

- Which route should be treated as the landing route: `/` with removal of the existing redirect, `/tutorials` as the current default destination, or another route? The repository currently redirects `/` to `/tutorials`, so this decides whether routing changes are required.

## Recommendation

Hold implementation for the route-mapping answer. Keep `skipSpec` false until the ambiguity is resolved; then add the focused UI/test change and verify the build as requested.
