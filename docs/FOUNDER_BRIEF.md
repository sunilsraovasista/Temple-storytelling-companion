# Temple Storytelling Companion — Founder Brief

**Working promise:** Every temple has a story. Help visitors understand it through respectful, source-linked, multilingual storytelling.

## The problem hypothesis
A visitor can reach a temple with curiosity but limited context. Information about its documented history, sacred significance, architecture and living traditions may be spread across books, videos, websites and human guides. Language, time and accessibility can make that context difficult to reach. This is a problem hypothesis to validate through interviews, not a measured market finding.

## The product
An India-focused, temple-specific storytelling companion. Visitors can search manually, open a temple story, explore connected chapters, inspect source and claim context, choose an available story language, use device text-to-speech on request, and save chapter text for offline reading. The experience is designed primarily for before and after a visit; on-site device use is only where each temple permits it.

**Pilot hypothesis:** Kashi Vishwanath, Varanasi, subject to research, permissions and validation.

## What makes the product distinct
- Temple-specific story journeys, not a generic travel listing.
- Visible source links and claim context.
- Clear separation between documented public records, official descriptions and religious tradition.
- UI language and story-content language are separate controls; unavailable translations are visibly pending rather than silently substituted.
- Device text-to-speech is user-initiated and labelled as device voice, not recorded narration.
- Saved temple stories and chapter text are device-local; offline text is not represented as offline audio.
- Respect for worship, privacy and temple/site rules; no automatic audio or required location permission for manual search and reading.

## Current implementation evidence (27 Dec 2026)
The integrated implementation is on branch `work/temple-integrated-story-and-locales`, draft PR #3.

- Expo / React Native application with Home, Explore, Profile, temple story and saved-library journeys.
- Search across the sample catalogue by temple, place and category, with region filters and empty states.
- Three Kashi source-linked research-preview chapters with source references and claim context.
- Interface navigation supports 12 Indian languages and persists the selected UI language.
- Story-content language is separate. English and Hindi chapter drafts are currently available; other translations remain pending review.
- User-initiated device text-to-speech is implemented; this is not professionally recorded narration.
- Temple-story bookmarks and saved chapter text use local device storage; no cross-device sync is claimed.
- Automated story-content and search tests, Expo dependency checks, Expo Doctor, TypeScript checks and Android/iOS/web bundle exports are part of the existing CI workflow. A previous integration-head run passed; new founder documentation commits still need the latest CI result.
- Kashi content remains a research preview pending independent subject, cultural and language review. Mantralayam and Hampi-related stories remain in research.

The sample catalogue is not a complete temple directory. No temple authority partnership, permission, completed user research, live pilot, user traction or revenue is claimed.

## Business value hypotheses to test
1. Visitors may value reliable, language-appropriate context more than generic information pages.
2. A reviewed story journey may improve understanding and post-visit recall.
3. A reusable editorial workflow may help cultural institutions or tourism partners maintain content with provenance.
4. A free introductory experience with optional institution-sponsored collections may be more appropriate than charging for essential visitor guidance.

These are hypotheses, not validated business outcomes.

## Proposed discovery and pilot
**Discovery:** Interview 18–24 recent temple visitors across first-time, repeat, family and heritage-curious segments; include cultural researchers and language reviewers. Ask about their last actual visit and information sources, not whether they like the app.

**Content pilot:** Select one temple only after stakeholder and site-rule checks. Review each chapter's sources, claim types, subject/cultural reviewer, language reviewer, version and correction route.

**Experience pilot:** Invite a small opt-in cohort to use stories before or after visits. Do not encourage device use where prohibited. Use consented, minimal analytics.

## Pilot success measures
- Search-to-story-start rate.
- Chapter start-to-completion rate, counting only reviewed chapters.
- User-initiated device TTS start and successful completion.
- Selected-language completion and unavailable-translation rate.
- Post-story clarity/usefulness feedback.
- Content correction rate and reviewer turnaround.
- Temple-rule and privacy complaints as release guardrails.

Set numeric targets after discovery and baseline measurement. Do not optimise for screen time during worship.

## What we are asking a founder/CEO or institutional partner
An exploratory 20-minute conversation with a leader in cultural heritage, tourism, visitor experience or digital products to pressure-test the problem, understand permissions and content-governance requirements, and assess whether a tightly scoped one-temple research pilot is worthwhile. This is a request for learning, not endorsement.

## Near-term build priorities
1. Complete independent subject, cultural and language review of Kashi research-preview chapters.
2. Build the editorial review and publishing workflow.
3. Add recorded narration only with appropriate rights, consent and review; keep device TTS clearly distinguished.
4. Expand reviewed story translations beyond English and Hindi.
5. Add content feedback and consent-respecting analytics.
6. Complete physical-device, accessibility, privacy and release checks.
7. Explore optional proximity only after temple/site permission and explicit opt-in.

## Boundaries
Not a temple-discovery directory, puja-booking system, devotional-commerce marketplace or generic travel app. No on-site phone use without checking local rules. No fabricated historical or religious claims.
