# Plan: optional greeting word for greet (issue-3)

Tier: medium. Two tasks. Each task ends with the tests green. The default for the open question is used: a greeting word of only spaces is used as given.

Acceptance criteria covered:
- Criterion 1 (`greet('Ada', 'Good evening')` gives `Good evening, Ada!`): Task 1.
- Criterion 2 (`greet('Ada')` gives `Hello, Ada!`): the existing test `greets by name` in `greet.test.mjs` stays unchanged and covers it.
- Criterion 3 (`greet('Ada', '')` gives `Hello, Ada!`): Task 2.
- Criterion 4 (a test for each case, and `npm test` passes): Tasks 1 and 2, and the final check in Task 2.

Checked against the repository: the only test file is `greet.test.mjs`, and it imports `greet` from `greet.mjs` directly, with no helpers. Nothing else calls `greet`, and the change adds an optional argument, so no existing test breaks. There are no fixed field lists or typed objects to repair. No build command and no format command are set in `zforge.yaml`, so the plan has no build or format step.

### Task 1: Calling greet with a greeting word says that word

Files:
- Test: `greet.test.mjs`
- Code: `greet.mjs`

Step 1, failing test first. Add this test to `greet.test.mjs`, after the existing test:

```js
test('uses the greeting word when one is given', () => {
  assert.equal(greet('Ada', 'Good evening'), 'Good evening, Ada!');
});
```

Run `npm test`. Expected result: this new test fails, showing `Hello, Ada!` where `Good evening, Ada!` was expected. The existing test passes.

Step 2, implement. Change `greet.mjs` to:

```js
export function greet(name, greeting) {
  const word = greeting ? greeting : 'Hello';
  return `${word}, ${name}!`;
}
```

Run `npm test`. Expected result: all tests pass, including `greets by name` (still `Hello, Ada!`).

Step 3, commit message: `Add optional greeting word to greet`

### Task 2: An empty greeting word still says Hello

Files:
- Test: `greet.test.mjs`

Step 1, test. Add this test to `greet.test.mjs`, after the test from Task 1:

```js
test('says Hello when the greeting word is empty', () => {
  assert.equal(greet('Ada', ''), 'Hello, Ada!');
});
```

Run `npm test`. Expected result: all tests pass. This test passes before and after the code change, because the code from Task 1 already treats an empty word as missing. It guards that fallback against a later change.

Step 2, no code change is needed. The implementation from Task 1 already covers this case.

Step 3, final check. Run `npm test`. Expected result: all three greeting cases and the existing test pass, with no failures.

Step 4, commit message: `Test that an empty greeting word says Hello`
