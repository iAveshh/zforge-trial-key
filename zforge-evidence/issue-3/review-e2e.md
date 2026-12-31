# End to end check: issue-3

No app was started for this change. The repository has no `aiReview.e2e` setting in `zforge.yaml`, so no request was sent and no screenshot was taken. Every check below was done by the test run and by reading the code.

| Criterion | Result | Evidence |
|---|---|---|
| 1. `greet('Ada', 'Good evening')` gives `Good evening, Ada!` | Pass (by test) | Test "uses the greeting word when one is given" in greet.test.mjs; test-output.txt shows it passed |
| 2. `greet('Ada')` gives `Hello, Ada!` | Pass (by test) | Test "greets by name" in greet.test.mjs; test-output.txt shows it passed |
| 3. `greet('Ada', '')` gives `Hello, Ada!` | Pass (by test) | Test "says Hello when the greeting word is empty" in greet.test.mjs; test-output.txt shows it passed |
| 4. A test for each case, and `npm test` passes | Pass (by code and test run) | greet.test.mjs has tests for the three cases; test-result.json shows exit 0 |

No screenshots were taken (`review-e2e-<n>.png` does not exist for this change).
