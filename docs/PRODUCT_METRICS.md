# Temple Storytelling Companion — pilot measurement plan

This is an evaluation plan. The repository contains working prototype interactions, but no usage baseline or pilot result is claimed.

## North Star
**Meaningful Story Journeys Completed (MSJC):** a consenting visitor completes an introduction and at least one substantive, reviewed chapter, or completes a reviewed short journey. A screen view or click alone does not count. Research-preview chapters do not count as reviewed journeys.

## Funnel
1. Search opened → search submitted → temple story opened.
2. Temple story opened → chapter opened.
3. Chapter opened → chapter completed (completion threshold to be validated).
4. If the visitor chooses device TTS: playback started → completed or intentionally stopped.
5. Optional return: visitor reopens a saved temple story or offline chapter.

## Metric definitions
| Metric | Definition | Guardrail |
|---|---|---|
| Search-to-story rate | Unique search sessions that open a temple / sessions with a search | Do not store raw search text by default |
| Story activation | Temple story opens / search sessions with results | Report no-result rate separately |
| Chapter completion | Completed reviewed chapters / reviewed chapter opens | Exclude research-preview content |
| TTS completion | User-initiated device TTS completions / TTS starts | Never autoplay; do not call device TTS recorded narration |
| Language success | Journeys completed in selected story language / journeys started in that language | Distinguish UI language from story language |
| Offline reopen success | Saved chapter texts reopened after app restart without network | Text only; no offline audio claim |
| Clarity feedback | Share of respondents rating story clarity positively | Voluntary survey; report sample size |
| Correction rate | Confirmed content corrections / published claims or chapters | Severity and time-to-correction |
| Review turnaround | Time from editorial submission to approval/rejection | Separate subject, cultural and language review |

## Privacy and respect guardrails
- Do not measure or optimise screen time inside a temple.
- Do not collect precise location by default.
- Do not collect raw audio, names, phone numbers or sensitive devotional details as analytics.
- Audio must be explicitly started by the visitor.
- Saved stories and language preferences are currently device-local; do not imply cross-device account sync.
- Treat any serious temple-rule or privacy complaint as a release blocker.

## Current implementation note
The integrated branch includes local search, source-linked Kashi research-preview chapters, claim/source context, user-initiated device TTS, 12-language UI selection, English/Hindi chapter drafts, and device-local saved temple stories and offline chapter text. The event instrumentation, completion tracking, feedback analytics and production analytics described above are planned and are not yet implemented.
