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
- **Initial languages proposed:** English and Hindi, followed by research-led expansion.

## Product principles
1. Trust before novelty: factual stories need attributable sources and review.
2. Separate documented history, traditional accounts, religious beliefs and creative interpretation.
3. Respect worship, temple customs, device restrictions and visitor privacy.
4. Manual search and offline access must work without location permission.
5. AI assists reviewed content workflows; it is not an unchecked authority.

## Documentation
- [Product vision](docs/PRODUCT_VISION.md)
- [User journeys](docs/USER_JOURNEYS.md)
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

## Inspiration and research references
The Temple Girl; AppsForBharat / Sri Mandir; Dex by Headout; MyAudioTour; DigiTour; Paryatan – Kashi; Spotstream; Devomsa; Katha.

These are research references only, not partnerships or endorsements. Competitor claims, current availability and feature details must be re-verified during formal discovery.

## Current implementation status
The repository contains an Expo SDK 54 / React Native application foundation with Home, Explore, Saved, Profile and temple-detail screens. The Home and Explore search entry points now open a local catalogue search that matches temple name, place, category and tagline. Featured temple cards navigate to their story overview.

The following remain planned or incomplete: reviewed temple-specific chapter content, a complete published reading experience, audio narration/playback, language switching, persistent saved stories, offline downloads, optional proximity suggestions, content reporting and an editorial review/publishing workflow. Some visible controls are still presentation placeholders. The current three-temple catalogue and chapter outlines and the chapter-reader screen are illustrative prototype structures, not a complete or source-reviewed directory or approved factual storytelling content.

No temple authority permission, partnership, on-site phone-use approval or production deployment is implied by this repository.
