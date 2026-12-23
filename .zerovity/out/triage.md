## Summary

Display “Welcome to Zerovity Factory vikasssss” only on `/tutorials`, the confirmed landing route, below the shared navbar and responsively on desktop and mobile, without changing login behavior.

## Evidence

- `angular-17-client/src/app/app.component.html` contains the shared navbar and router outlet; there is no welcome message.
- `angular-17-client/src/app/app-routing.module.ts` redirects `/` to `tutorials`; tutorials, details, and add are the only declared routes.
- `angular-17-client/src/app/app.component.css` is empty; `angular-17-client/src/app/app.component.spec.ts` tests root component rendering.
- `angular-17-client/src/app/components/tutorials-list/tutorials-list.component.html` is the `/tutorials` page template; `tutorials-list.component.css` and `.spec.ts` are its focused styling and test surfaces.
- `angular-17-client/package.json` defines `build` and `test` scripts. No login-related code or linked tickets/documents were found in the searched repository/request.
- Code graph tools were unavailable; findings are based on direct file/search inspection.
- Human answer: the welcome message should appear only on the landing route, not every routed page.
- Human answer: `/tutorials` is the landing route.

## Complexity and risk

- **Complexity: S** — likely a small Angular layout/template and styling change with a focused component test.
- **Risk: low** — present evidence points to a UI-only change; no login implementation was found in the searched app code.

## Gaps

None. The route scope and landing route are resolved.

## Recommendation

Proceed with a focused template/CSS/test change in the tutorials-list component. No routing or login changes are indicated. The implementation should run existing tests and `ng build`.
