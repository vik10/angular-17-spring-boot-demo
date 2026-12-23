# Test Gap Analysis: ZF-8

| Behaviour | Existing test | Gap | Test to add |
|---|---|---|---|
| Exact welcome text | `TutorialsListComponent.should display the welcome message on the tutorials landing page` | It checks only `textContent`, so unrelated extra text can pass. | Query `.welcome-message` and assert exact trimmed text equals `Welcome to Zerovity Factory vikasssss`. |
| Placement below header | No test | There is no assertion that the navbar precedes the message. | Add a DOM/routing integration assertion that the navbar is present and `.welcome-message` appears after it in document order. |
| Desktop visibility | No test | CSS is present but not tested at desktop viewport. | Add a browser test at a desktop viewport and assert `.welcome-message` is visible and within the viewport. |
| Mobile visibility | No test | CSS is present but no mobile viewport, wrapping, or overflow assertion exists. | Add a browser test at a mobile viewport and assert the message is visible and not horizontally overflowing. |
| Landing route | No component-route test | Routing is not covered in the welcome test. | Add a router test for `/` redirecting to `/tutorials` and rendering `TutorialsListComponent` with the message. |
| Login unchanged | No login diff/test surface | No login implementation or tests were changed. | No new test required if login behavior is excluded from the landing route change. |
