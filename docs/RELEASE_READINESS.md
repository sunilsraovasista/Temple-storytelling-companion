# Release Readiness and Pilot Acceptance

## Status boundary
The current branch delivers the multilingual interface foundation and profile language preference persistence. It is not yet a complete public launch: translated/reviewed story bodies, audio playback and transcripts, offline chapter packs, location opt-in flows, editorial source UI and physical-device QA remain separately gated.

## P0 — content integrity and permissions
- Each claim in a chapter has source mapping and evidence label: documented history, traditional account, religious belief/interpretation or approved creative retelling.
- No chapter goes live without subject review and language/cultural review for the displayed locale.
- A contested or regional tradition is attributed explicitly; do not flatten differing traditions into a single universal assertion.
- Temple-specific mobile-use rules are checked with a dated source/authority; app tells users to put devices away wherever required.
- No in-temple recording, photography, scanning or device interaction is encouraged unless permitted.
- Content correction, temporary unpublish and version rollback have an accountable owner.

## P0 — user experience
- Manual search works without granting location permission.
- Permission prompts explain purpose and are optional; no automatic audio playback.
- Story can be prepared before arrival and resumed after leaving.
- Language preference persists after force-close/relaunch and has a visible change path.
- UI locale and story-content locale are separately represented; never imply narrative/audio translation merely because navigation labels changed.
- Clear source, belief/history distinction, transcript and accessibility controls are available for published content.
- Low-end Android, screen-reader labels, font scaling, contrast, no-network and slow-network states tested.

## P1 — content and audio
- Reviewed chapter text and narration are aligned; audio/text mismatch report available.
- Playback pause/resume, seek, background behavior and audio focus tested on supported devices.
- Download is resumable, checks storage, uses checksum/version and can be deleted.
- Offline state shows which language/chapter is cached and which needs connectivity.
- Story length and depth labels are honest, not inferred from unreviewed content.

## Analytics and experiment contract
Events: `temple_search`, `temple_profile_open`, `story_start`, `chapter_complete`, `language_change`, `audio_start/pause/complete`, `download_start/success/failure`, `source_open`, `content_report`, `location_opt_in/out`. Do not include precise location in analytics; aggregate coarse context only when consented and required.

North-star candidate: unique users completing a reviewed chapter with a meaningful completion signal per week. Guardrails: content corrections, audio failure, language mismatch, permission denial/opt-out, prohibited-device complaints, privacy incidents and accessibility blockers.

## Pilot gates
1. **Research gate:** user interviews and site-rule review complete; initial pilot geography and content scope justified.
2. **Editorial gate:** 100% of pilot chapters source-mapped, reviewed and versioned in every published language.
3. **QA gate:** all critical journeys pass on at least two physical Android device classes; iOS acceptance also required before iOS public release.
4. **Safety gate:** manual search without GPS, no autoplay, permission revocation, content takedown and data deletion tested.
5. **Pilot gate:** controlled cohort; daily content/privacy issue review; pre-registered completion and trust guardrails.
6. **Expansion gate:** only expand temple/language coverage after review throughput, correction rate and localization quality demonstrate repeatability.

## Stop/rollback
Pause affected content or feature immediately for serious factual/tradition misrepresentation, violation of temple phone rules, privacy exposure, unauthorized audio/imagery or a critical accessibility defect.

## Non-goals for initial pilot
No puja booking, commerce, generic temple directory, forced GPS, automatic audio trigger, or claim that the app replaces local guides, temple authorities or lived worship.

## Media rights gate
- Every temple photograph, illustration, map, audio recording and narration voice has documented ownership/license, source, attribution requirement, permitted territories/use and expiry where applicable.
- Do not ship remote stock URLs or scraped temple imagery as final content without rights verification and stable hosting/consent.
- Temple-specific images must be contextually accurate; generic/placeholder imagery must be visibly marked in preview builds.
- Narration scripts and voice recordings require reviewer approval and documented rights; synthetic voice output is not presumed rights-cleared.

## Current prototype limitations
- Home search and region chips operate only on the three local sample preview records (Kashi, Mantralayam and Hampi). This is a story-preview navigation aid, not a complete temple directory or national discovery service; east/west currently have no sample records.
- Cards show “Preview”, not estimated narration duration. No fabricated reading/audio progress is shown.
- Generic chapter outlines are not published story content. Detail view discloses English preview and narration availability; chapter translation and audio remain disabled until reviewed content exists.

## User journey acceptance checklist
See [USER_JOURNEY_QA.md](./USER_JOURNEY_QA.md) for reproducible Home/Explore search and region filtering, 12-language preference persistence, bookmark save/reopen/remove, unknown temple handling and content/temple etiquette checks. These device steps are still outstanding; automated CI does not substitute for Android/iOS acceptance.
