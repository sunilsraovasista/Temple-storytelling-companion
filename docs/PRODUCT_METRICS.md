# Temple Storytelling Companion — pilot measurement plan

This is an instrumentation and evaluation plan. Except for the prototype interactions listed as implemented in the repository, no usage baseline or pilot result is claimed.

## North Star
**Meaningful Story Journeys Completed (MSJC):** a consenting visitor completes an introduction and at least one substantive, reviewed chapter, or completes a reviewed short journey. A click or screen view alone does not count.

## Funnel
1. Search opened → search submitted → temple story opened.
2. Temple story opened → chapter opened.
3. Chapter opened → chapter completed (completion definition to be validated).
4. If audio is implemented: audio started by user → playback completed or intentionally stopped.
5. Optional return: visitor returns to a saved story after the first session.

## Metric definitions
| Metric | Definition | Guardrail |
|---|---|---|
| Search-to-story rate | Unique search sessions that open a temple / sessions with a search | Do not store raw search text by default |
| Story activation | Temple story opens / search sessions with results | Report no-result rate separately |
| Chapter completion | Completed chapter events / chapter opens | Count only published/reviewed chapters |
| Audio completion | User-initiated audio completions / audio starts | Never autoplay; respect device/site rules |
| Language success | Journeys completed in selected language / journeys started in that language | Track fallback and missing translation |
| Clarity feedback | Share of respondents rating story clarity positively | Voluntary survey; report sample size |
| Correction rate | Confirmed content corrections / published claims or chapters | Severity and time-to-correction |
| Review turnaround | Time from editorial submission to approval/rejection | Separate historical, religious and language review |

## Privacy and respect guardrails
- Do not measure or optimise screen time inside a temple.
- Do not collect precise location by default.
- Do not collect raw audio, names, phone numbers or sensitive devotional details as analytics.
- Audio must be explicitly started by the visitor.
- Make analytics consent clear and optional where required.
- Treat any serious temple-rule or privacy complaint as a release blocker.

## Current implementation note
The current app has local search and a chapter-reader preview. The above event instrumentation, completion tracking, audio metrics and production analytics are planned and are not yet implemented.
