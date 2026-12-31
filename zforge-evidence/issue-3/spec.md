# Add an optional greeting word to greet (issue-3, #3)

## Problem

Anyone who wants a greeting other than "Hello", such as "Good evening", has to edit the text by hand, because `greet` always says "Hello".

## Goals

- Calling `greet` with a greeting word uses that word, for example "Good evening, Ada!".
- Calling `greet` with only a name still says "Hello, Ada!".
- An empty greeting word also says "Hello, Ada!".
- Tests check all three cases.

## Non-goals

- Other languages, or greetings that depend on the time of day.
- Changes to any file other than the greeting code and its tests.
- Trimming or cleaning the greeting word.

## Design

- `greet` in `greet.mjs` gets an optional second argument, `greeting`.
- If `greeting` is a non-empty value, the function uses it in place of "Hello". Otherwise it uses "Hello". A missing (`undefined`) greeting word also gives "Hello". A word of only spaces counts as non-empty and is used as given, until the open question below is answered.
- The output keeps its form: `<greeting>, <name>!`.
- `greet.test.mjs` gets tests for the three cases in the acceptance criteria. The existing test (name only, "Hello") stays as it is.
- No other file changes. The README says nothing about `greet`'s arguments, so it stays as it is.

## Alternatives

- A default parameter (`greeting = 'Hello'`). It only replaces a missing value, so an empty string would still be used. The ticket rules that out, so it is not used.
- An options object, `greet(name, { greeting })`. The ticket asks for a second argument, so it is not used.

## Acceptance criteria

1. `greet('Ada', 'Good evening')` returns `Good evening, Ada!`.
2. `greet('Ada')` returns `Hello, Ada!`.
3. `greet('Ada', '')` returns `Hello, Ada!`.
4. The test file has a test for each of the three cases, and `npm test` passes.

## Risks and rollback

- Risk: low. One small function changes. Calls with only a name behave as before.
- Rollback: a plain revert of the commit works. The change adds no files, so a revert removes no new file.
- The change needs no change to protected files, to the configuration or to the dependencies.

## Assumptions

- The name is used as given, as it is today.
- The greeting word is text. Other types are not part of this ticket.
- A missing greeting word (`undefined`) means no greeting word, so "Hello" is used.

## Open questions

- Should a greeting word of only spaces also fall back to "Hello"? **If you approve:** no, the spaces are used as given, so `'  '` gives `   , Ada!`.
