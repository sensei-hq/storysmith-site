# Security policy

## Reporting a vulnerability

Please report security issues privately, not as public issues:

**GitHub private advisories:**
https://github.com/sensei-hq/storysmith-site/security/advisories/new

(For another suite repo, swap the repo name in that URL.)

Include what you found, where, and how to reproduce it. Proof-of-concept
details stay between us. Please give us a fair chance to ship a fix
before publishing details. Good-faith research reported this way is
welcome and will not be treated as hostile.

## What to expect

We aim to acknowledge every report, confirm the issue, and coordinate
a fix and disclosure timeline with the reporter.

## Scope

This policy covers the StorySmith suite repos under `sensei-hq`
(the apps, platform, contracts and this site). Issues in third-party
services the suite connects to (your own cloud storage, app stores,
model providers) belong with those providers — though tell us too if
a connection of ours puts you at risk.

Secrets never belong in issues, commits, logs or reports: API keys
live in the keychain/env of the user's own machine and are resolved
at call time only.
