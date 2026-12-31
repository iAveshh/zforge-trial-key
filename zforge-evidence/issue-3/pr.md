# Let callers choose the greeting word

Callers can now choose the word that opens a greeting, such as "Good evening", instead of always getting "Hello".

## Why

Anyone who wanted a greeting other than "Hello" had to edit the text by hand. This change lets them pass the word in.

## What changed

Callers get a greeting with their chosen word, for example "Good evening, Ada!".

- A call with only a name still says "Hello, Ada!", as before.
- An empty greeting word also says "Hello, Ada!".
- A greeting word of only spaces is used as given. This follows the default in the spec; a person should confirm it.
- The change touches only the greeting code and its tests.

## How verified

- AC1: Test "uses the greeting word when one is given" in greet.test.mjs - passed
- AC2: Test "greets by name" in greet.test.mjs - passed
- AC3: Test "says Hello when the greeting word is empty" in greet.test.mjs - passed
- AC4: `npm test` runs all three tests - passed

The security review found no issue: the change only builds text and has no input, secret, dependency or command.

Not verified: how the greeting looks in a real app, because the project has no app to run. The change is small and is covered by the three tests above.

## Risk and rollback

- Risk: low. One small function changes, and calls with only a name behave as before.
- The change needs no change to protected files, to the configuration or to dependencies.

- **Not checked:** a greeting word of only spaces is not covered by a test. Its behaviour follows the spec default, which a person should confirm.
- **To undo:** revert the change. It adds no files and stores no data, so no data must be restored.

## Out of scope

- Other languages, and greetings that depend on the time of day.
- Trimming or cleaning the greeting word.
