# Release readiness gates

## Product and content
- Each published chapter has source-to-claim mapping, source date, evidence type, reviewer, approval state, content version and correction path.
- Distinguish documented history, traditional accounts, religious belief and interpretation.
- Kashi chapters remain visibly marked as research preview until subject, cultural and language review is complete.
- Mantralayam and Hampi-related stories remain unpublished until researched and reviewed.
- UI language and content language remain separate. Never imply a translated chapter is available unless the reviewed text exists.

## Temple etiquette and visitor safety
- Confirm each temple's device, photography, audio and on-site usage rules before enabling near-site prompts.
- No audio autoplay. Location is optional and opt-in.
- Manual search, saved reading and offline chapter text must work without location permission.
- Provide a visible reminder to follow the temple's own instructions.

## Media and rights
- Record ownership/license, source, attribution, permitted use, territories and expiry for every image, map, recording and narration voice.
- Do not ship scraped or unverified temple imagery as final content.
- Device text-to-speech must be labelled as such and not represented as a recorded narration.

## Engineering and privacy
- UI language preference and saved stories are device-local; document this clearly.
- No user location is collected for manual search or reading.
- Validate offline behavior, corrupt saved content, storage errors and app restart.
- Review API access, durable content storage, audit, retention/deletion and operational monitoring before launch.

## Accessibility and quality
- Test TalkBack/VoiceOver labels, text scaling, contrast, focus order, touch target sizes and reduced-motion behavior.
- Execute the user journeys in [USER_JOURNEY_QA.md](./USER_JOURNEY_QA.md) on physical Android and iOS devices.
- Run story-content tests, Expo dependency check, Expo Doctor and TypeScript typecheck on the exact release candidate.

## User journey checklist
See [USER_JOURNEY_QA.md](./USER_JOURNEY_QA.md) for Home/Explore search, 12-language UI persistence, separate story-language selection, temple/chapter saving, source inspection, device TTS and temple-etiquette checks.

## Go / no-go
No public release until editorial, cultural, language, media-rights, temple-permission, security, accessibility and physical-device gates are signed off.
