# Initial Technical Architecture

## Principles
- Separate temple knowledge and reviewed story content from generated narration.
- Manual search works without location permission.
- Location is optional and never automatically starts audio.
- Offline audio and text are first-class capabilities.
- Track content versions, sources, reviewers and corrections.
- Minimize personal data collection.

## Suggested stack (not final commitments)
- Mobile: React Native + Expo.
- Backend: Python + FastAPI.
- Database: PostgreSQL + PostGIS.
- Audio/content storage: Supabase Storage or compatible object storage.
- Search: PostgreSQL full-text search initially.
- Maps: OpenStreetMap-compatible services.
- Analytics: PostHog or suitable open-source alternative.
- Admin: lightweight web content-management interface.

## High-level flow
Mobile/Web App → API Backend → Temple & Story Database → Reviewed Content Service → Language/Audio Delivery → Offline Cache.

Content operations:
Research sources → Editorial workspace → Verification and expert review → Localization review → Publish versioned story → Deliver to clients.

## Core entities
- Temple: stable ID, name, aliases, region, coordinates where appropriate, visitor rules and source records.
- Story: stable ID, temple ID, title, category, evidence type, language, depth, publication state and version.
- Chapter: story ID, sequence, text, audio asset, duration and transcript.
- Source: citation, author/publisher, publication details, URL or archival reference, access date and claim mapping.
- Review: reviewer role, decision, comments, date and version reviewed.
- LanguageVariant: source chapter, language, localization status and reviewer.
- VisitorRule: temple/area, rule, source, effective date, review date and confidence.
- UserPreference: language, accessibility settings and saved content; collect only what is needed.
- ExperienceEvent: privacy-conscious story engagement event with retention limits.

## Location behavior
1. Ask permission only when location features are introduced.
2. Provide manual search as an equivalent path.
3. Use coarse or on-device geofence handling where practical.
4. Do not transmit continuous location history by default.
5. Never auto-play audio.
6. Apply temple-specific device and area restrictions.
7. Allow location to be disabled without breaking core functionality.

## Offline behavior
- User explicitly downloads a temple pack.
- Pack contains reviewed text, audio, transcripts, language and version metadata.
- Display last-updated date.
- Support removal and refresh of outdated packs.
- Withdrawn content must not remain available indefinitely in offline packs.

## AI boundaries
AI may help summarize source material, draft story variants, translate, prepare narration scripts and support search. It must not create unsupported historical or religious claims. Published content requires source traceability and human approval.
