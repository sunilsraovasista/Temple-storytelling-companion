# Temple Storytelling Companion

> Every temple has a story. Every visitor deserves the opportunity to understand it.

A standalone, multilingual, location-aware storytelling companion that helps people understand the history, religious significance, traditions, architecture and stories of temples they plan to visit or are visiting.

## Product direction
This is **not primarily a temple-discovery directory or puja-booking app**. The core product is temple-specific understanding through researched, accessible text and audio storytelling.

## Agreed decisions
- **Audience:** Everyone — children, young people, adults, senior citizens, first-time visitors and regular devotees.
- **When it works:** Before a visit and when near a temple; learning can continue afterwards.
- **Experience:** Structured chapters, audio narration, language choice and adjustable story depth.
- **Temple restrictions:** Respect each temple's rules. Support pre-visit downloads and post-visit listening. On-site phone use only where permitted.
- **Location:** Optional, opt-in proximity suggestions; never automatically start audio.
- **Pilot candidate:** Kashi Vishwanath, Varanasi, subject to research, permissions and validation.
- **Language requirement:** Multilingual Indian-language support is a core product requirement. Every temple and chapter must show its actual reviewed language availability; the product is not capped at two languages.

## Product principles
1. Trust before novelty: factual stories need attributable sources and review.
2. Separate documented history, traditional accounts, religious beliefs and creative interpretation.
3. Respect worship, temple customs, device restrictions and visitor privacy.
4. Manual search and offline access must work without location permission.
5. AI assists reviewed content workflows; it is not an unchecked authority.

## Documentation
- [Product vision](docs/PRODUCT_VISION.md)
- [User journeys](docs/USER_JOURNEYS.md)
- [Visitor research plan](docs/USER_RESEARCH.md)
- [Competitor landscape](docs/COMPETITOR_ANALYSIS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Content governance](docs/CONTENT_GOVERNANCE.md)
- [MVP roadmap](docs/ROADMAP.md)
- [Open questions](docs/OPEN_QUESTIONS.md)
- [Founder brief](docs/FOUNDER_BRIEF.md)
- [Founder outreach](docs/FOUNDER_OUTREACH.md)
- [LinkedIn launch pack](docs/LINKEDIN_LAUNCH_PACK.md)
- [Product metrics and pilot measurement](docs/PRODUCT_METRICS.md)
- [3-minute demo script](docs/DEMO_SCRIPT.md)

## Current implementation
- Home and Explore journeys link to source-reviewed temple profiles; sample search works by temple, place, category and region without location permission.
- Kashi has three source-linked research-preview chapters in English and Hindi.
- Interface navigation and controls support 12 Indian languages with a saved UI-language preference. The story reader has a separate content-language selector; only English and Hindi chapter drafts are currently available, and other translations remain visibly pending review.
- Chapters support device text-to-speech on user request; audio never auto-plays.
- Saved chapter text and saved temple stories are stored locally on this device. Chapter text can be reopened offline; this does not download a recorded audio file.
- Mantralayam and the Hampi-related temple stories remain in research; no placeholder text is presented as verified history.
- Kashi content is explicitly marked as a research preview pending independent subject, cultural and language review.

## Release boundary
This is a working product slice, not a public launch. Proximity/location, approved human narration, reviewed translations, a full editorial CMS, temple permissions and production content operations remain open. Do not use on-site where device use is restricted.


## QA evidence
- [User journey QA checklist](docs/USER_JOURNEY_QA.md)
- [Release readiness gates](docs/RELEASE_READINESS.md)
