# Add an optional greeting word to greet (issue-3)

## Why

People who want a greeting other than "Hello" have to edit the code by hand. `greet` can now take the greeting word as an optional second argument.

## What changed

Planned: `greet` takes an optional greeting word and uses it instead of "Hello" when it is not empty. Tests cover the three cases: a greeting word, no greeting word, and an empty greeting word.

## How verified

Not built yet. The plan is to run `npm test` and check the three acceptance cases.

## Risk and rollback

Low risk: calls with only a name behave as before. A plain revert of the commit works, because no file is added.

## Out of scope

Other languages, greetings that depend on the time of day, and changes to any file other than the greeting code and its tests.
