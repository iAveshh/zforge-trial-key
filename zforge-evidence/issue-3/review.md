# Review

The change adds an optional greeting word to `greet`. Calls with only a name still say "Hello". I read the full diff against the commit before the change and checked it against each acceptance criterion in the spec.

## Spec compliance

- AC1, `greet('Ada', 'Good evening')` gives `Good evening, Ada!`: met. Covered by the test "uses the greeting word when one is given".
- AC2, `greet('Ada')` gives `Hello, Ada!`: met. Covered by the existing test "greets by name", unchanged.
- AC3, `greet('Ada', '')` gives `Hello, Ada!`: met. Covered by the test "says Hello when the greeting word is empty".
- AC4, a test for each case and `npm test` passes: met. Three tests, all passing.

## Correctness

- A missing greeting word (`undefined`) falls back to "Hello", as the spec asks.
- A greeting word of only spaces is used as given. This is the answer the spec's open question gives by default, and no one has changed it.
- The output keeps the form `<greeting>, <name>!`.
- No other file changed. The change adds no dependency and no configuration.

## Code quality

- The change is small and has no dead code.
- The ternary `greeting ? greeting : 'Hello'` could be written more briefly, but it reads clearly and matches the plan. Not changed.

## Findings

- None open. No finding needed a fix, so no commit was made for this review.

## Test results

- `npm test` on the present code: 3 passing, 0 failing.
