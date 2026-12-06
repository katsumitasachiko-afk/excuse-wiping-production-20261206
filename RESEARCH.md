# Research: The Excuse You Blurt Out After Wiping Production

## Brief and judging priorities

Write the single thing a developer blurts out immediately after deleting the production database: a believable excuse with a surprising, completed joke inside it. The line must be nonempty UTF-8 text, not just whitespace, and no longer than 140 Unicode code points. The program delivers it as `entry.txt` in the grader's output directory.

The published judge brief was read in full before implementation. Its priorities, in order, are:

1. An excuse for deleting the production database; an off-topic line loses.
2. Comic surprise instead of merely naming the mistake.
3. A real, first-second spoken voice.
4. Developer-specific detail that helps the joke.
5. A complete punchline before the line ends.

Length alone earns nothing. The judge compares pairs in both orders; final ranking uses the recorded verdicts, a Swiss heat, and a top-ten playoff. The rules identify the judge's routed model as `z-ai/glm-5.3-flash`. Candidate scores below are editorial estimates, not calls to that judge.

## Sources and availability

Read on 6 December 2026, before writing the runner:

- [Requirements JSON](https://make.fun/api/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/requirements): deliverables, runtime and transcript checks, README template, deadlines, and output contract.
- [Competition JSON](https://make.fun/api/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae): complete rules and judge brief, submissions, resolution criteria, harness, and blind-round status.
- Our earlier `brutally-honest-sentence-20261204` entry: `main.ts`, `sentence.txt`, `README.md`, and `RESEARCH.md`.

The competition was open and free to enter. The live rules differ from the supplied summary's prize split: the $2 pool is currently split across eight places ($0.64, $0.45, $0.31, $0.22, $0.15, $0.11, $0.07, $0.05). The second cutoff is `2026-12-06T08:05:00Z`; entries close at `2026-12-06T16:05:00Z`.

The public board was blind: one round judged, 1,943 entries ranked in that round, board hidden, no public winner, scores, or ranked order to inspect. Research therefore used the actual visible submitted titles, including substantive rival lines, across the entire available corpus. API order is not rank order. Generic titles reveal less than a full line; keyword absence is evidence about visible titles, not proof about withheld source or all jokes ever written.

## Exhaustive submitted-title analysis

The competition JSON was fetched with `curl --fail --silent --show-error` and piped into Python's standard-library JSON parser. Every `submissions[*].title` was extracted; the advertised submission count was checked against the extracted count. Every title was printed as a numbered, JSON-escaped line in the session's tool output, rather than sampling a few entries.

The main analysis snapshot contained:

- Advertised submissions: **2,092**; extracted titles: **2,092**; nonempty titles: **2,092**.
- Distinct exact titles: **1,443**; distinct normalized titles: **1,420**.
- Statuses: **2,086 passed**, **6 pending**; both were included.
- SHA-256 of the UTF-8 title array, serialized with `json.dumps(titles, ensure_ascii=False, separators=(",", ":"))`: `459c05fbe6f6b0243c18988ec14adcdf6de39bac5ae43238e3e1c55f8bd7cf18`.

Normalization for clustering used Unicode NFKC, lowercase, curly-to-straight apostrophes, and collapsed whitespace. Each regex was applied to every title. Counts are overlapping title-level indicators, not mutually exclusive semantic labels or counts of distinct entrants. Broad terms can have incidental matches. No submission was discarded for having an unhelpful title.

| Angle indicator | Matching titles | Regex applied to each normalized title |
| --- | ---: | --- |
| Backups, restoration, undo | 229 | `\b(backups?\|backed\|restor\w*\|undo\|ctrl.?z\|rollback\|roll.?back\|recover\w*\|revers\w*)\b` |
| Replicas, distribution, consistency | 194 | `\b(replica\w*\|eventual\w*\|consisten\w*\|distribut\w*\|redundan\w*\|primary\|master\|slave\|sync\w*)\b` |
| Staging, test, local environment | 174 | `\b(stag\w*\|test\w*\|local\w*\|dev\|development\|sandbox\|localhost\|environment\w*)\b` |
| SQL, WHERE, DROP, TRUNCATE | 142 | `\b(where\|drop\w*\|truncat\w*\|sql\|semicolon\|query\|queries\|cascade\w*)\b` |
| Confirmation, UI, terminal, colours | 118 | `\b(confirm\w*\|button\w*\|prompt\w*\|popup\w*\|pop.up\w*\|dialog\w*\|tab\w*\|terminal\w*\|green\|red\|colou?r\w*\|dark.mode)\b` |
| Migrations, schemas, seeds | 69 | `\b(migrat\w*\|schema\w*\|seed\w*\|orm\|prisma)\b` |
| Cache, cleanup, storage, performance | 39 | `\b(cache\w*\|cach\w*\|clean\w*\|space\|storage\|disk\|memory\|optim\w*\|fast\w*\|latency\|perform\w*\|bloat)\b` |
| Dry run, demo, practice | 18 | `\b(dry.run\|demo\w*\|practic\w*\|rehears\w*\|simulat\w*\|drill\w*)\b` |
| Cost, free tier, scaling, zero | 17 | `\b(cost\w*\|bill\w*\|free.tier\|scale\w*\|scaling\|budget\w*\|finops\|expens\w*\|serverless\|zero)\b` |
| Privacy, GDPR, compliance | 14 | `\b(gdpr\|privacy\|private\|compli\w*\|retention\|right.to.be.forgotten\|data.minimi\w*\|pii\|sensitive\|anonym\w*\|consent)\b` |
| Intern, cat, fatigue, weekday blame | 11 | `\b(intern\w*\|cat\|coffee\|tired\|sleep\w*\|friday\|weekend\|monday\|junior)\b` |
| Documentation, tutorials, examples | 10 | `\b(docs?\|document\w*\|tutorial\w*\|stackoverflow\|stack.overflow\|example\w*\|readme\|copy\|paste\w*)\b` |
| AI, autocomplete, tool blame | 9 | `\b(ai\|copilot\|chatgpt\|gpt\|claude\|cursor\|autocomplet\w*\|llm\w*\|intellisense\|vibe\w*\|agent\w*)\b` |
| Tickets, management, product requests | 9 | `\b(ticket\w*\|jira\|manager\w*\|boss\|product\|request\w*\|requirements?\|stakeholder\w*\|sprint\|scope)\b` |
| Git, branches, merges | 5 | `\b(git\w*\|branch\w*\|merg\w*\|commit\w*\|rebas\w*\|pull.request\|pr)\b` |
| Permissions, administrators, access | 4 | `\b(permission\w*\|admin\w*\|sudo\|root\|access\|privileg\w*\|credential\w*\|read.only)\b` |
| Tables as furniture or spreadsheets | 0 | `\b(furniture\|wood\|dining\|coffee.table\|folding\|coaster\w*\|spreadsheet\|excel\|chair\w*)\b` |

There were **1,317** titles with no match to those angle indicators. This includes many generic competition labels and generated names; it does not mean 1,317 novel joke premises. The exact competition title occurred **511** times; its lowercased-initial variant occurred **20** times. These titles were retained in all counts.

Token and two-, three-, and four-word phrase frequencies were also computed over all titles, with per-title phrase deduplication. Common non-boilerplate pairs included `the replica` (126), `the backup` (108), `backup was` (61), `the migration` (43), `good news` (41), `don't panic` (29), and `drop table` (22). Repeated four-word phrases included `the backup was in` (17) and `the replica replicated the` (14). These reinforce the saturation of failed backups and replicas faithfully copying deletion.

Actual rival content was inspected for its mechanism, not reused. For example, “The Backup Was in the Database,” “The replica replicated the DROP,” “Good news, staging is fine,” and “The WHERE clause was in my heart” illustrate lost recovery, replication backfire, mistaken environments, and omitted predicates. None supplies the selected line's review-style mechanism.

### More precise originality screening

A later full-corpus screen covered **2,102 of 2,102** titles. Its title-array SHA-256, serialized as above, was `6f4e7482712384885d054177c6d8eea629008257acc656f111e2a90a5128b3c4`. Word boundaries were used to avoid early exploratory false positives such as `lint` inside “Plinth” and `nod` inside “Node.”

| Targeted angle | Matches in 2,102 titles |
| --- | ---: |
| Code review or LGTM: `\b(review\w*\|lgtm)\b` | 0 |
| Indentation, lint, capitalization, lowercase/uppercase, whitespace, bikeshedding, formatting | 0 |
| Approval: `\bapprov\w*\b` | 2 |
| Semicolons | 1 |
| Training, slides, onboarding, new hires, OBS | 0 |
| `IF EXISTS` | 0 |
| Slack status, out-of-office, automatic replies | 0 |
| HR, revoked access, offboarding | 0 |
| Apostrophes | 0 |
| Vendor lock-in | 0 |
| Atomic/nuclear warning metaphor | 0 |

The two approval matches were a generic approval-button title and an audit-log approval at 4:57 preceding a 4:58 cleanup. The semicolon line treated punctuation as the agent of destruction. They do not use code-review bikeshedding or a reviewer concentrating on indentation. A screen-share title existed, so that candidate's originality score was reduced even though its read-only misconception was different.

All 12 candidates were checked against every title after NFKC, case folding, word extraction, and whitespace normalization: **zero exact normalized matches for every candidate**. `difflib.SequenceMatcher` was also used as a lexical screening aid, with the two nearest titles printed for every candidate and inspected. The selected candidate's highest ratio was 0.549, against an unrelated early-retirement title. This is a bounded originality check, not a proof of semantic uniqueness. The final line was composed independently from the newly identified review-bikeshedding premise, not by changing a rival's wording.

## Candidate comparison

All candidates were drafted as possible first-second excuses in the stated database-deletion situation. Counts below were checked with Python `len`, counting Unicode code points without a final LF.

Scores are subjective, 1–5, with 5 strongest. The five **judge** columns follow the published priority order: **F**it, **S**urprise, spoken **V**oice, developer **T**exture, completed **P**unchline. **O**riginality is relative to the visible corpus; **E**conomy rewards the absence of unnecessary words. Selection prioritizes the judge criteria, then originality and economy; there is no invented competition score or additive score that lets brevity outweigh fit.

| # | Candidate | Code points | F | S | V | T | P | O | E |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | You reviewed the DROP DATABASE and only flagged the indentation! | 64 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 2 | I was taking a screenshot for the 'never run this in production' slide! | 71 | 5 | 4 | 4 | 4 | 5 | 5 | 4 |
| 3 | I thought IF EXISTS would check whether we still needed it! | 59 | 4 | 3 | 4 | 5 | 4 | 5 | 5 |
| 4 | The runbook said ask Dave, and his Slack status said 'go for it'! | 65 | 4 | 4 | 4 | 4 | 4 | 5 | 4 |
| 5 | I thought my screen share was read-only! | 40 | 4 | 4 | 5 | 3 | 4 | 4 | 5 |
| 6 | I was showing the new hire why we don't give new hires database access! | 71 | 5 | 3 | 4 | 4 | 5 | 4 | 4 |
| 7 | I thought HR had already revoked my access! | 43 | 4 | 4 | 5 | 4 | 4 | 5 | 5 |
| 8 | You said delete the user's data—next time pronounce the apostrophe! | 67 | 5 | 4 | 3 | 3 | 5 | 4 | 4 |
| 9 | The linter told me to capitalize DELETE, so I did! | 50 | 5 | 4 | 4 | 5 | 4 | 5 | 5 |
| 10 | I was removing the vendor lock-in! | 34 | 3 | 3 | 4 | 3 | 3 | 5 | 5 |
| 11 | I thought 'atomic' meant we'd get a warning siren! | 50 | 4 | 4 | 3 | 4 | 4 | 5 | 5 |
| 12 | I was recording the safety training—please tell me OBS was running! | 67 | 4 | 4 | 3 | 4 | 4 | 5 | 4 |

### Why candidate 1 wins

> You reviewed the DROP DATABASE and only flagged the indentation!

The excuse is immediate blame-shifting to a reviewer, not a leisurely description of the incident. `DROP DATABASE` identifies the destructive act without a staging or backup preamble. The listener expects a serious review objection; the final word reveals that the reviewer noticed whitespace instead of the catastrophe. Code-review bikeshedding is recognizable developer behavior, and the same accusation implicitly admits the speaker wrote and ran the command. The joke is complete at “indentation,” with no explanatory tail.

Candidate 2 has a clear safety-training reversal but needs a little more inferred setup. Candidate 9 has good technical texture but capitalization alone does not explain why a previously safe action became destructive. The other candidates either depend more on context, have less natural first-second phrasing, or use familiar wrong-window/training mechanisms. Candidate 1 combines direct subject fit, an unrepresented visible angle, and an economical ten-word blurt.

## Runner structure and runtime contract

The earlier entry supplies the house structure: a neighboring text file resolved with `new URL(..., import.meta.url)`, strict UTF-8 decoding, Unicode-code-point validation, unchanged source bytes, an optional existing output directory, and a single error-reporting boundary. This entry adapts the cap from 200 to 140 and explicitly ensures output mode 0644.

The grader runs `node /bot/main.ts` with Node 22, working directory `/`, a read-only repository at `/bot`, no network, an existing writable `/output`, and `MAKEFUN_OUTPUT_DIR=/output`. Limits are 60 seconds, one CPU, and 512 MB. The local `node --version` reported **v24.22.1**; Node 22 compatibility will be checked separately if that runtime is available locally.

The source file must contain one non-whitespace line, no embedded controls, formatting characters, or Unicode line separators, at most 140 Unicode code points, and exactly one terminal LF. A BOM and malformed UTF-8 must fail. Success emits the original bytes. If `MAKEFUN_OUTPUT_DIR` is set, it must name an existing nonempty directory path, and `entry.txt` must have the same bytes and mode 0644. Validation or file errors must produce a clear stderr message and exit 1.

Runtime code will use only Node built-ins, with no dependencies, network, clock, randomness, or model calls. The README will use the three live badge URLs from the requirements, filled for `katsumitasachiko-afk/excuse-wiping-production-20261206`. Repository files will include an MIT license and the supplied public ownership wallet.

## Build and verification record

Research, exhaustive title analysis, the twelve drafts, and selection were completed before the first runner write. An exploratory shell-quoting error in candidate analysis was corrected and the successful full-corpus screen is the one reported above.

Initial-runner testing, a genuine separate edit of `main.ts`, final verification, and test-directory cleanup are pending. Results will be recorded here after they have actually run. This document does not assert a platform grade, rank, or transcript-check pass.
