# ZF-18 Test Gap Analysis

| Behaviour | Existing test | Gap | Test to add |
|---|---|---|---|
| 19:00 IST selects evening | `AC1 uses Good evening at 19:00 IST` | No remaining gap; mutation of the boundary or wrong string is asserted | None |
| 23:59 IST remains evening | `AC2 uses Good evening at 23:59 IST` | No remaining gap; the test would fail for an implementation that returns morning late at night | None |
| 18:59 IST selects morning | `AC3 uses Good morning at 18:59 IST` | No remaining gap; the test catches a boundary off by one minute/hour | None |
| 00:00 IST selects morning | `AC4 uses Good morning at 00:00 IST` | No remaining gap; midnight is directly fixed and asserted | None |
| Browser timezone differs from IST | `AC5 uses IST when browser-local hour differs` | No remaining gap; it verifies the local hour differs and asserts the IST greeting | None |
| Morning DOM rendering | `AC6 renders only Good morning at 18:59 IST` | No remaining gap; exact heading plus exclusion assertion cover the rendered result | None |
| Evening DOM rendering | `AC7 renders only Good evening at 19:00 IST` | No remaining gap; exact heading plus exclusion assertion cover the rendered result | None |
| Exactly one greeting on initialization | `AC8 recreates ... morning/evening greeting` | No remaining gap for this change; fresh fixtures and one-heading assertions cover both cases | None |
