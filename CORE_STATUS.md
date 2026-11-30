# Core gameplay development preview
- 01: reveal and synchronized 3-second suspense on questions 5/10/15; drumroll not implemented.
- 02: streak and best streak retained.
- 03: rank movement, nearest higher rival, leader change; no rival overtaken-specific animation or direct messaging yet.
- 04: fastest correct answer on host.
- 05: optional confidence and private caught/lucky results; requires preview database rules.
- 06: comeback, photo finish, chosen one, perfect class, plot armor; visual notifications are text, not final animations.
- Scores derived from answer records instead of separate player score writes. Formula unchanged. Existing player score field is now a legacy placeholder. Client-provided answer time/points remain trust risks; rules are draft, not emulator-tested. All-answer listener increases data exposure and bandwidth; optimize before production. Public client contains answer key. Host waits for timer or manual reveal to allow confidence selection. No browser or real multiplayer tests performed. Do not deploy over production. Use isolated Firebase project for testing. Systems 7–21 not implemented in this increment.
