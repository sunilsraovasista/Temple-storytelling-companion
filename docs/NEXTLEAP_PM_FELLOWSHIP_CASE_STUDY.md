# Temple Storytelling Companion — NextLeap Product Management Fellowship Case Study

> **Scope lock:** India-only temples for the current phase. This is a standalone temple storytelling product. It is not a temple-discovery directory, puja-booking product, devotional-commerce platform, or global temple guide. The existing Notion product repository remains the source of truth for the agreed concept and is not being rewritten by this case study.

## Executive summary

**Product:** Temple Storytelling Companion  
**Working promise:** Every temple has a story. Every visitor should have the opportunity to understand it.  
**Problem space:** Visitors often reach a temple without an accessible, coherent understanding of its significance, documented history, traditions, architecture, symbols, and associated stories. Information is scattered across search, videos, books, websites and local guides, and it is not consistently structured for the specific temple or visitor context.  
**Proposed solution:** A multilingual, temple-specific storytelling experience that people can use before a visit, near a temple only where device use is permitted, and after the visit. It combines short connected chapters, text and immersive audio, adjustable depth, optional location-aware suggestions, and offline access.  
**Initial pilot hypothesis:** Kashi Vishwanath, Varanasi, subject to research, expert validation, applicable permissions and confirmation of temple rules.  
**Language requirement:** Multilingual Indian-language coverage is a core requirement. Each temple and chapter must show its actual reviewed language availability; the product is not capped at two languages.  
**Product principle:** Technology should support understanding and appreciation, never distract from worship or violate temple rules.

This document applies NextLeap's Product Manager Fellowship thinking sequence: business outcomes and systems thinking; discovery and user research; problem framing and ideation; validation and design; metrics and experimentation; PRD and roadmap; technical readiness and launch. It is a working case study, not a claim that discovery interviews or pilot validation have already happened.

---

# 1. Business outcomes → Product outcomes

## 1.1 Business context and product category

The product sits at the intersection of:
- Cultural and heritage interpretation.
- Temple-specific knowledge and storytelling.
- Audio-guided learning for real-world places.
- Multilingual digital content.
- Optional location-aware experiences.

The product's value is not measured by the number of temples listed. The value is whether a visitor meaningfully understands a temple's stories and context.

## 1.2 Business model hypotheses

These are options to test, not decisions already made.

| Model | How it could work | Benefit | Risk / validation needed |
|---|---|---|---|
| Free core experience | Temple profiles, introductory stories and selected chapters free | Low-friction access and reach | Content production and audio costs |
| Freemium | Introductory chapters free; deeper curated story collections or premium audio packs paid | Tests willingness to pay without blocking basic knowledge | Must prove premium value; avoid paywalling essential visitor information |
| Sponsored cultural content | A credible cultural institution or tourism partner supports a story collection | Funds high-quality content | Editorial independence and clear sponsorship disclosure |
| Institutional licensing | Tourism bodies, heritage institutions or temple authorities license curated content | Potential sustainable B2B revenue | Long procurement cycles, permissions and service expectations |
| Donations / patron support | Voluntary contributions to support research and language coverage | Aligns with public cultural value | Uncertain and potentially inconsistent revenue |

**Recommendation for discovery:** Do not choose monetisation before user research. Validate willingness to pay separately from user need. Keep essential temple-rule and visitor-safety information accessible.

## 1.3 Actors, actions and entities

| Actor | Actions | Entities / data touched |
|---|---|---|
| First-time visitor | Search, select language, choose story depth, read/listen, download, resume, report issue | Temple, profile, story, chapter, language, download, feedback |
| Repeat devotee / visitor | Explore deeper chapters, compare traditions, revisit saved stories | Temple, tradition, story, saved item |
| Family / parent | Choose simple narration, prepare children before visit | Audience mode, story depth, audio |
| Researcher / content editor | Research, write, attach sources, classify claims, submit for review | Source, claim, story version, chapter |
| Subject-matter / cultural reviewer | Review historical, religious and cultural accuracy | Claim, source, review decision |
| Language reviewer / narrator | Localise, review pronunciation and narration | Translation, audio asset, glossary |
| Temple authority / site representative (where available) | Clarify site-specific rules and review visitor guidance | Temple rules, approved guidance, restricted zones |
| Product operations / administrator | Publish, unpublish, correct, audit, monitor | CMS, publication state, audit log |
| Product / engineering / analytics | Maintain service, measure funnels, protect privacy | Events, API, database, access logs |

## 1.4 System map: how value is created

Researcher identifies temple and sources  
→ Claims are extracted and classified  
→ Story editor drafts connected chapters  
→ Subject expert reviews facts, traditions and interpretations  
→ Language reviewer localises and checks pronunciation  
→ Cultural review checks respectful framing  
→ Temple/site rule guidance is checked where appropriate  
→ Content is versioned and published  
→ Visitor discovers temple manually or through optional location suggestion  
→ Visitor selects language and story depth  
→ App delivers text/audio, online or offline  
→ Visitor completes meaningful chapters  
→ Visitor feedback and content corrections enter the editorial queue  
→ Team improves content and experience.

**Critical dependency:** Content quality and trust are core product infrastructure, not a post-launch content task.

## 1.5 Business outcome and product outcome

**Long-term business outcome:** Build a trusted, repeatable and financially sustainable way to make temple-specific cultural and spiritual context accessible to visitors across India.

**Initial product outcome:** A visitor can find a supported temple, choose a language and story depth, consume reviewed chapters before or after a visit, and report an issue without needing location permission or using a phone where prohibited.

## 1.6 KPI tree

**North Star Metric: Meaningful Temple Story Experiences Completed (MTSEC)**

A completed experience should be counted only when:
1. A visitor opens a supported temple story.
2. Consumes a meaningful portion of the experience (proposed threshold: completes the introduction plus at least one substantive chapter, or completes a curated short journey).
3. The content is available in the selected language and is not blocked by an unresolved content-quality issue.

The exact threshold must be tested; do not treat it as validated yet.

**KPI tree**

Meaningful Temple Story Experiences Completed  
├── Qualified temple discovery  
│   ├── Search-to-temple-profile rate  
│   ├── Search success rate  
│   └── Supported-temple coverage for search demand  
├── Story activation  
│   ├── Profile-to-story-start rate  
│   ├── Language selection completion  
│   └── Story-depth selection rate  
├── Meaningful consumption  
│   ├── Chapter start-to-completion rate  
│   ├── Curated journey completion rate  
│   ├── Audio playback success rate  
│   └── Offline playback success rate  
├── Repeat value  
│   ├── 7-day and 30-day return to a story  
│   ├── Stories completed per active visitor  
│   └── Cross-temple repeat exploration  
└── Trust and safety guardrails  
    ├── Content correction rate and severity  
    ├── Review turnaround time  
    ├── Temple-rule complaint count  
    ├── Privacy complaints / location opt-in rate  
    └── Accessibility and playback failure rate

**Guardrail:** Do not optimise time spent inside a temple, screen time during worship, or automatic audio starts.

---

# 2. Product discovery and user research

## 2.1 Discovery objective

Determine whether visitors have a recurring, meaningful problem understanding a temple's significance and whether a temple-specific, source-backed, multilingual story journey is more useful than their current alternatives.

## 2.2 Initial user segments (hypotheses)

| Segment | Context | Likely job-to-be-done | Key uncertainty |
|---|---|---|---|
| First-time temple visitor | Visiting a famous or unfamiliar temple | Understand why this temple matters and what I am seeing | Is the knowledge gap strong enough to drive use? |
| Family visitor | Visiting with children or elders | Explain the temple in an accessible and respectful way | What narration depth and accessibility are needed? |
| Repeat devotee | Knows the temple but wants deeper context | Explore history, traditions and architecture beyond familiar knowledge | What is genuinely new or useful? |
| Heritage/culture-curious traveller | Visits temples as part of cultural travel | Understand local history, symbolism and sacred geography | How do we avoid becoming a generic travel guide? |
| Regional-language visitor | Prefers a language other than English | Understand stories naturally in a familiar language | Which languages matter most at the pilot? |
| Senior / accessibility-led visitor | May prefer audio, larger text or simple navigation | Access stories with minimal visual or interaction burden | What accessibility requirements are essential? |

These are research segments, not validated personas.

## 2.3 Jobs to be Done

**Core JTBD:** When I plan to visit or have visited a temple in India, help me understand why it matters, what its stories and traditions mean, and what I am seeing, in a language and depth I can follow, without making me violate temple rules or interrupt worship.

Supporting jobs:
- Before visit: "Help me prepare so I do not arrive without context."
- During permitted use: "Help me understand the site around me without distracting me."
- After visit: "Help me revisit stories and understand what I experienced."
- Family: "Help me explain the temple to a child in an engaging, age-appropriate way."
- Trust: "Help me distinguish documented history from traditional accounts and beliefs."

## 2.4 Research plan

**Recommended first round:** 18–24 interviews, followed by a lightweight survey. This is a proposed sample, not completed research.

| Participant group | Target interviews | Recruitment approach |
|---|---:|---|
| First-time visitors to a major temple | 6–8 | Recent visitors through personal networks and travel communities |
| Repeat visitors / devotees | 4–5 | Local communities and visitor groups |
| Family visitors | 3–4 | Parents who visited temples with children |
| Heritage-curious travellers | 3–4 | Travel communities |
| Researchers / historians / cultural practitioners | 2–3 | Public institutions, academics and credible practitioners |

Avoid recruiting only friends who already like the concept. Include people who do not use audio-guide apps.

## 2.5 Interview questions

Ask about actual past behaviour, not whether someone likes the proposed app.

1. Tell me about the last temple you visited. What made you choose it?
2. Before the visit, what did you want to understand about the temple?
3. What did you search, read, watch or ask someone?
4. Which information was difficult to find or confusing?
5. Did you understand the temple's history, deity significance, rituals, architecture or local traditions? Which parts remained unclear?
6. Did you use a guide, audio, a book, a website or a video? What worked and what did not?
7. Were there restrictions on phones, photography or audio? How did you respond?
8. Did you want to learn anything after leaving the temple?
9. Which language did you prefer? Did language availability affect understanding?
10. Have you ever paid for a guide, book, audio tour or related experience? What did you pay for and why?
11. What would make you distrust a temple story?
12. What would make this kind of experience inappropriate or distracting?

**Do not lead with:** "Would you download our app?" or "Would you pay ₹X?" Ask for evidence of existing behaviour first.

## 2.6 Survey dimensions

- Recent temple visit frequency.
- First-time vs repeat visit.
- State / region and temple visited.
- Preferred language.
- What the respondent wanted to understand.
- Information sources used.
- Confidence in the information found.
- Whether phone/audio use was permitted.
- Whether they wanted to continue learning after the visit.
- Preferred format: text, audio, transcript, illustration.
- Story depth preference.
- Accessibility needs.
- Prior spending on guides or cultural experiences.

Do not infer demand from survey intent alone; compare with interview evidence and actual behaviour.

## 2.7 Research synthesis

For each interview:
- Record a concise, anonymised summary.
- Capture exact user phrases separately from interpretation.
- Tag evidence by job, pain point, workaround, trigger, context and severity.
- Use affinity mapping to identify repeated patterns.
- Map each insight to supporting interviews and counterexamples.
- Separate observed evidence, interpretation and open hypothesis.

**Evidence status labels**
- Observed: directly reported or demonstrated behaviour.
- Corroborated: repeated across multiple independent participants.
- Hypothesis: plausible but not validated.
- Decision: product choice made based on available evidence.
- Open: requires further research.

## 2.8 Opportunity sizing

Do not invent a TAM number. Build a bottom-up model once reliable data is collected.

Potential annual reachable users  
= annual visitors to selected pilot temples  
× share of visitors who have the target information need  
× share reachable through chosen distribution  
× realistic adoption rate.

Potential meaningful experiences  
= reachable users × activation rate × meaningful completion rate.

Data required:
- Official temple / tourism visitor statistics where available.
- State tourism and Ministry of Tourism datasets.
- Supported temple coverage and language mix.
- Interview-derived need incidence.
- Pilot funnel conversion.

Do not use total Indian population, all religious visitors or app-store downloads as a proxy for addressable demand.

---

# 3. Current visitor alternatives and discovery evidence

Visitors currently piece together temple context through search, videos, books, websites, local guides, temple publications, signage, family and community knowledge. Research must establish which sources visitors trust, what remains difficult to understand, where language and accessibility gaps occur, and how people continue learning before and after a visit.

## 3.1 Current information journey audit

| Current information path | What to understand | Research questions |
|---|---|---|
| Search and public web pages | How visitors find basic temple context | Which queries do they use? How do they judge accuracy? |
| Video and audio content | How visitors learn stories and traditions | Do they find the right temple and the right depth? Can they resume later? |
| Books and published scholarship | How visitors seek deeper history and interpretation | Is the material accessible, current and understandable to the visitor? |
| Local guides and temple volunteers | How visitors receive contextual explanation | Which questions are answered well? Where does availability vary? |
| Temple signage and publications | What context is available on site | Which languages, locations and subjects are covered? |
| Family and community knowledge | How traditions and stories are passed on | What is remembered, what differs by tradition, and what needs careful attribution? |

## 3.2 Differentiation hypothesis

1. Temple-specific knowledge organized into connected, resumable chapters.
2. Visible source provenance and clear distinction between documented history, religious tradition and local memory.
3. Story depth and explanation style adapted to age and familiarity.
4. Multilingual narration with language-specific review and pronunciation checks.
5. Phone-restriction-aware design, pre-visit preparation and post-visit continuation.
6. Optional location suggestions without forced tracking or automatic playback.
7. Offline access and a clear content-correction process.

These are product hypotheses to validate with visitors and subject-matter reviewers.

## 3.3 Visitor journey audit checklist

- Can visitors explain why they chose a particular source?
- Can they find temple-specific context without knowing specialist terms?
- Do they distinguish historical claims from traditional accounts?
- Which languages do they actually use when learning?
- What information is missing before, during permitted use and after a visit?
- How do visitors behave where phone use is restricted?
- Can they save a story and resume it later?
- What makes them trust, question or report a story?

# 4. Problem framing

## 4.1 Problem statement

Visitors to temples across India who want to understand a temple's significance often have to piece together information from fragmented sources. The information may be difficult to navigate, inconsistent in depth or unavailable in the visitor's preferred language. The gap is especially visible for first-time visitors and people who want to understand more than basic directions or devotional services.

### Two connected problem patterns from real travel contexts

The discovery problem has at least two forms. Both should be investigated; neither should be treated as validated market-wide evidence yet.

**Pattern A — The destination is known, but its significance is not understood.** A visitor may travel to a temple such as Mantralaya without knowing the story and spiritual significance of Sri Raghavendra Swamy, the Moola Brindavana, the Matha's tradition and the place's cultural context. The hypothesis that visitors from other regions (including North India) have lower prior awareness must be tested through interviews and visitor research, not assumed as a fact.

**Pattern B — The famous destination is known, but connected sacred places are missed.** A visitor may plan a Hampi trip around its famous heritage monuments and remain unaware of important sacred places in the wider Hampi–Anegundi region, such as Navabrindavana, Yantrodharaka Hanuman Temple and Anjanadri Hill. These places have distinct histories, traditions and visitor contexts. Karnataka and Koppal tourism sources describe Anjanadri as traditionally believed to be Hanuman's birthplace; other traditions and sources identify different sacred geographies, so the product must attribute the belief rather than present a contested religious tradition as universally settled fact. Karnataka Tourism describes Yantrodharaka as a Hanuman shrine near Virupaksha Temple, with its own tradition associated with Sri Vyasaraja.

**Product implication:** The experience should explain both the temple/place itself and, where historically, geographically and culturally relevant, its connections to nearby or associated sacred places. This is contextual storytelling—not a generic nearby-places directory. A visitor should understand why a place matters, how it relates to the destination, and which traditions or historical sources support the account.

**Discovery questions to validate:**
- What did visitors know about the destination before travelling?
- Which associated sacred places did they know about, visit or miss?
- How did they discover those places: local people, guides, family, maps, search or chance?
- Did they have enough time and practical information to visit them?
- Which language and story format would have helped?
- Did they want a connected route, or simply context they could explore before/after the trip?
- How do awareness and knowledge gaps vary by home state, language, age and first-time/repeat status?

**Research caution:** "Most North Indian visitors are unaware" and "most Hampi visitors miss these places" are hypotheses from the product owner's observations, not quantified findings. Validate them with interviews, intercept surveys and credible visitor data before using them in market sizing or launch claims.

## 4.2 User problem statement

"When I visit a temple I do not know well, I want to understand its significance, history, traditions and stories in a language and format I can follow, so that the visit has more context and meaning—without distracting me from worship or asking me to use my phone where it is prohibited."

## 4.3 How Might We

- How might we help a first-time visitor understand a temple before arriving?
- How might we present history, tradition and belief without conflating them?
- How might we make temple-specific stories accessible in multiple Indian languages?
- How might we support learning when phone use is restricted at the site?
- How might we help visitors continue learning after the visit?

## 4.4 Assumptions and risks

| Assumption / risk | Why it matters | Validation |
|---|---|---|
| Visitors experience a meaningful knowledge gap | Core problem may be weak or occasional | Interviews and behavioural evidence |
| Temple-specific chapters are more useful than general search | Establishes product value | Prototype comparison task |
| Users will listen to audio | Drives content production cost | Usability test and pilot playback |
| Hindi and English are sufficient for initial pilot | Language coverage affects reach | Interview language mix and pilot demand |
| Kashi Vishwanath is a suitable pilot | Requires reliable sources and clear site constraints | Source audit, rule verification and expert input |
| Device use is restricted in some areas | Safety, respect and experience | Temple-specific official guidance; no assumptions |
| Location improves relevance | Permission and battery/privacy costs | Compare manual search vs optional proximity suggestion |
| Human-reviewed content can scale | Editorial operating model | Time/cost per chapter and reviewer capacity |
| Users may pay for deeper stories | Monetisation uncertainty | Price interviews and ethical concept tests |

## 4.5 Product risks

- Historical misinformation.
- Misrepresentation of beliefs or sectarian traditions.
- Inadequate source attribution.
- Poor pronunciation or translation.
- Audio use in prohibited areas.
- Inaccurate temple-rule guidance.
- Location privacy concerns.
- Low repeat usage after a single visit.
- High content production and review cost.
- Poor connectivity at temple locations.
- Accessibility barriers.
- Overdependence on AI-generated material.

Mitigation principles are detailed in the content governance and technical sections below.

---

# 5. Ideation, prioritisation and MVP definition

## 5.1 Solution options considered

| Option | Description | Pros | Limitations |
|---|---|---|---|
| A. Temple directory | Search temples and read basic facts | Simple to build | Does not solve fragmented storytelling |
| B. Audio-only guide | Listen to a single long temple narration | Immersive and screen-light | Hard to navigate, language and depth constraints |
| C. Chapter-based temple storytelling | Structured chapters, text/audio, language and depth controls | Modular, resumable, accessible before/after visit | Requires editorial and audio operations |
| D. Location-triggered tour | Automatically starts stories based on proximity | Contextual | Privacy, battery, false triggers and temple-rule risks |
| E. Full cultural super-app | Add bookings, puja, commerce, travel, community and more | Broad surface area | Scope expansion and loss of product focus |

**Selected direction for MVP:** Option C, with manual search as the default. Option D is a later, optional enhancement and must never auto-play.

## 5.2 Prioritisation method

Use RICE as a directional framework. Reach, Impact and Confidence scores are not yet empirically measured; the table is an initial prioritisation hypothesis. Effort is relative engineering/content effort.

| Feature | Reach | Impact | Confidence | Effort | Priority rationale |
|---|---|---|---|---|---|
| Temple search and profile | High | High | High | Medium | Entry point for every journey |
| Reviewed story chapters | High | Very high | Medium | High | Core product value |
| Hindi and English | High | High | Medium | High | Required for pilot accessibility |
| Text and audio playback | High | High | Medium | High | Core experience |
| Story depth options | Medium | Medium | Medium | Medium | Helps different visitor contexts |
| Offline downloads | High | High | Medium | Medium | Critical where connectivity/device use is limited |
| Source and claim governance | High | Very high | High | Medium | Trust and safety foundation |
| Feedback / correction reporting | Medium | High | High | Low | Enables quality loop |
| Optional proximity suggestions | Medium | Medium | Low | High | Defer until core journey validated |
| User accounts / social sharing | Low-Medium | Low | Low | Medium | Avoid unless needed for save/resume |
| Paid subscriptions | Unknown | Unknown | Low | High | Validate only after value |

## 5.3 MVP scope

**Must have**
- Search temples by name, city and state.
- Temple profile with verified basic information and site-specific guidance.
- Language selection (Hindi and English pilot hypothesis).
- Chapter list grouped by topic.
- Quick introduction, standard and deep story-depth options (validate durations).
- Readable text and narrated audio.
- Audio controls and transcript.
- Download story package for offline access.
- Resume progress locally or through optional account.
- Feedback and content issue reporting.
- Content CMS with source references, claim classification, review states and version history.
- Analytics for core funnel and quality guardrails.

**Should have**
- Save favourite temples and stories.
- Accessibility settings: text size, playback speed and screen-reader support.
- Related chapter suggestions within the same temple.
- Clear "phone use not permitted / follow site rules" visitor notice where verified.

**Could have after validation**
- Optional location-based suggestion.
- Curated thematic trails around permitted public areas.
- More Indian languages.
- More temples.
- Downloadable family-friendly story packs.

**Out of scope for this product phase**
- Puja booking or chadhava.
- Temple discovery as the main value proposition.
- Generic travel booking, hotels, food or transport.
- Social feed or community network.
- Automatic audio playback.
- Phone-use instructions that are not confirmed for the specific temple.
- Global temple coverage.
- AI-generated religious claims published without human review.

---

# 6. User journeys and workflows

## 6.1 Before-visit journey

User opens app  
→ Searches temple by name / city / state  
→ Selects supported temple  
→ Reads temple profile and visitor guidance  
→ Chooses Hindi or English  
→ Chooses quick / standard / deep story  
→ Selects a chapter  
→ Reads or listens  
→ Downloads selected chapters for offline use  
→ Leaves with context before visiting.

## 6.2 Near-temple journey (only where permitted)

User optionally enables location  
→ App detects a supported nearby temple area  
→ App displays a suggestion; it does not start audio  
→ User checks site guidance and whether phone use is allowed in their current area  
→ User chooses to open the story only if permitted  
→ If phone use is restricted, user keeps the device away and uses pre-visit or post-visit content instead.

## 6.3 After-visit journey

User opens recently viewed temple  
→ App restores chapter progress  
→ User explores missed chapters  
→ Reads/listens to related context  
→ Saves story or shares feedback  
→ Correction enters content review queue where applicable.

## 6.4 Content publishing workflow

Temple candidate identified  
→ Research brief created  
→ Primary and secondary sources collected  
→ Claims recorded individually  
→ Claims classified: historical / traditional account / religious belief / interpretation / creative element  
→ Draft chapters written  
→ Subject expert reviews accuracy and nuance  
→ Cultural reviewer checks representation and tone  
→ Language reviewer checks translation and pronunciation  
→ Site rules reviewed from authoritative information where available  
→ Editorial owner approves release  
→ Version published with review date  
→ User feedback monitored  
→ Corrections triaged and republished with change history.

---

# 7. User stories and acceptance criteria

## Epic 1 — Temple discovery and profile

**US-01 Search for a temple**  
As a visitor, I want to search by temple name, city or state so that I can find the temple I plan to visit.

Acceptance criteria:
- Search accepts temple name and location text.
- Results show temple name, city/state and a short verified description.
- Empty and no-result states explain what the user can do next.
- Search works without location permission.
- Unsupported temples are not presented as having a complete story.

**US-02 Understand the temple profile**  
As a first-time visitor, I want a clear temple overview so that I understand the basic significance before opening chapters.

Acceptance criteria:
- Profile displays only reviewed content.
- Content distinguishes documented information from attributed traditions where applicable.
- Site guidance is shown only when sourced and reviewed.
- Last-reviewed date is available in content details.

## Epic 2 — Language and story depth

**US-03 Select language**  
As a visitor, I want to select my preferred available language so that I can understand the story comfortably.

Acceptance criteria:
- Available languages are clearly displayed.
- App does not imply a language is available when its content/audio is incomplete.
- Language choice persists for the session and can be changed.
- Missing translation falls back transparently to an available language; it never silently serves an unreviewed translation.

**US-04 Choose story depth**  
As a visitor, I want a quick, standard or deep version so that I can choose based on my time and interest.

Acceptance criteria:
- Each depth has a clear estimated duration.
- The duration is based on actual narration length.
- Chapters remain coherent and do not remove critical context.
- Duration labels are hypotheses until tested with users.

## Epic 3 — Chapter reading and listening

**US-05 Browse chapters**  
As a visitor, I want stories split into chapters so that I can explore one topic at a time.

Acceptance criteria:
- Chapters are grouped into meaningful themes.
- Each chapter shows title, language and estimated duration.
- Chapter order is clear but users can select any available chapter.
- Incomplete or under-review chapters are not publicly accessible.

**US-06 Listen to narration**  
As a visitor, I want to listen to a reviewed narration so that I can learn without continuously reading the screen.

Acceptance criteria:
- Play, pause, seek and playback-speed controls work.
- Playback never starts automatically due to location.
- Audio failure offers a text alternative.
- Audio language matches selected language.
- Audio asset is linked to the approved text version.

**US-07 Read transcript**  
As a visitor, I want a readable transcript so that I can follow along or use the content without audio.

Acceptance criteria:
- Transcript matches the approved story.
- Text is readable at supported sizes.
- Screen readers can navigate headings and controls.
- Audio and text version mismatch is flagged to content operations.

## Epic 4 — Offline and resume

**US-08 Download chapters**  
As a visitor, I want to download selected chapters before visiting so that I can access them without network connectivity.

Acceptance criteria:
- Download size and progress are shown.
- User can cancel or remove a download.
- App indicates which chapters are available offline.
- Offline playback works after network disconnection.
- Updates do not silently overwrite a story while it is playing.

**US-09 Resume a story**  
As a visitor, I want to resume a story so that I can continue after the visit.

Acceptance criteria:
- Last opened temple and chapter are retained locally.
- Account sign-in is not mandatory for basic use.
- If sync is supported, user is told what data is synced.
- User can clear saved history.

## Epic 5 — Location and respectful use

**US-10 Optional nearby suggestion**  
As a visitor, I want an optional suggestion for a supported nearby temple so that I can find its story more easily.

Acceptance criteria:
- Location permission is optional.
- Manual search remains available.
- Nearby detection suggests content but never auto-plays.
- No location data is retained beyond what is necessary and disclosed.
- Site-specific restrictions are displayed only when verified.

## Epic 6 — Feedback and trust

**US-11 Report a content issue**  
As a visitor, I want to report an incorrect or unclear story so that the team can review it.

Acceptance criteria:
- Report flow captures temple, chapter, issue category and optional explanation.
- User is not asked for unnecessary personal data.
- Report receives a reference ID or confirmation.
- Critical reports can trigger temporary unpublishing pending review.

## Epic 7 — Editorial operations

**US-12 Review and publish content**  
As an editor, I want to publish only fully reviewed content so that visitors receive trustworthy stories.

Acceptance criteria:
- Draft cannot be published without required source and review metadata.
- Each factual claim links to one or more sources.
- Reviewers and timestamps are recorded.
- Historical facts, traditional accounts and beliefs have distinct labels.
- Published versions are immutable; corrections create a new version.
- Unpublish and rollback are available to authorised editors.

---

# 8. Product Requirements Document (PRD)

## 8.1 Context

The current information journey is fragmented. The product organises temple-specific knowledge into reviewed, multilingual chapters that can be accessed before and after a visit and near a site only where permitted.

## 8.2 Objective

Validate and deliver one end-to-end temple storytelling experience for the pilot candidate, with search, reviewed chapters, language selection, text/audio and offline access.

## 8.3 Non-goals

- Becoming a general travel marketplace.
- Offering puja or chadhava booking.
- Replacing priests, local guides or temple authorities.
- Encouraging phone use during worship.
- Publishing AI-generated religious/historical claims without human review.
- Launching all Indian temples or all Indian languages in the first release.

## 8.4 Functional requirements

1. Temple search by name, city and state.
2. Temple profile with approved overview and site guidance.
3. Chapter catalogue and chapter detail.
4. Language and story-depth selection.
5. Text content and audio playback.
6. Offline download and playback.
7. Local progress and optional account sync.
8. Content feedback/reporting.
9. Editorial CMS with roles and review workflow.
10. Analytics events for discovery, activation, consumption and trust.

## 8.5 Non-functional requirements

- Reliability: core downloaded stories must work offline.
- Performance: search and chapter views should load within agreed performance budgets on common mid-range Android devices; targets to be set after baseline testing.
- Accessibility: screen-reader semantics, scalable text, sufficient contrast, captions/transcripts and usable controls.
- Privacy: location opt-in; collect minimum data; clear retention and deletion policy.
- Security: role-based editorial access, secure API, encrypted transport, protected admin workflows.
- Content integrity: versioning, source provenance, reviewer audit trail and rollback.
- Localisation: Unicode and Indian-language rendering, text expansion and audio pronunciation review.
- Observability: crash reporting, playback failures, API errors and content pipeline monitoring.

## 8.6 Edge cases

- Temple not found.
- Temple found but no reviewed stories available.
- User's preferred language is unavailable.
- Audio asset missing or corrupt.
- Network lost during streaming.
- Device storage insufficient for download.
- User opens an outdated downloaded chapter.
- Content is withdrawn after a correction.
- GPS is inaccurate or permission denied.
- User is near a temple but in a phone-restricted area.
- User reports a potentially sensitive or disputed claim.
- Multiple traditions have different accounts of the same story.
- Festival dates or timings change.
- A temple changes visitor restrictions.
- User uses assistive technology or has limited digital literacy.

## 8.7 Dependencies

- Credible source access and source licensing.
- Subject-matter and cultural reviewers.
- Translation and narration reviewers.
- Site-specific visitor-rule verification.
- Audio production and storage.
- Reliable temple metadata and location data.
- Privacy, legal and content policies.

---

# 9. Technical architecture and operational design

## 9.1 Proposed low-cost architecture

Mobile app (React Native + Expo)  
→ FastAPI backend  
→ PostgreSQL database (PostGIS only for optional geographic queries)  
→ Reviewed content service  
→ Object storage for audio and downloadable assets  
→ Local device cache for offline content  
→ Lightweight web CMS for editorial operations  
→ Product analytics and monitoring.

This is a proposed architecture aligned with the existing Notion direction; validate technology choices against team capability and expected scale before implementation.

## 9.2 Core entities

- Temple: id, canonical name, alternate names, city, state, coordinates (optional), tradition/deity metadata, visitor guidance status.
- TempleRule: temple id, rule text, source URL/reference, scope/area, effective date, last verified date, reviewer.
- Story: id, temple id, theme, audience, publication status, version.
- Chapter: id, story id, sequence, title, depth, language, text, duration.
- Claim: id, chapter id, claim text, evidence class, confidence/review status.
- Source: id, title, publisher/author, URL or archive reference, source type, publication date, access date, rights notes.
- ClaimSource: claim id, source id, supporting/contradicting context.
- Review: object id, reviewer role, decision, comments, timestamp.
- Translation: chapter id, language, text, reviewer and status.
- AudioAsset: chapter id, language, voice/narrator, file reference, duration, approved version.
- UserProgress: anonymous/local or account-scoped progress, chapter and timestamp.
- DownloadManifest: content version, language, asset sizes and integrity hash.
- Feedback: temple/chapter, issue category, explanation, status, timestamps.

## 9.3 API surface (illustrative)

- GET /temples?query=&city=&state=
- GET /temples/{temple_id}
- GET /temples/{temple_id}/stories
- GET /chapters/{chapter_id}?language=
- GET /chapters/{chapter_id}/audio?language=
- GET /temples/{temple_id}/download-manifest?language=
- POST /feedback/content-issue
- POST /events (or analytics SDK)
- Admin endpoints for source, claim, draft, review, publish, unpublish and rollback.

All admin endpoints require role-based authorisation and audit logging.

## 9.4 AI usage boundaries

AI may assist:
- Source organisation and summarisation.
- Draft outlines and editorial suggestions.
- Translation drafts.
- Pronunciation/terminology checks.
- Narration production support.
- Search and tagging.

AI must not:
- Invent temple history or religious claims.
- Merge conflicting traditions into one asserted fact.
- publish unreviewed content.
- fabricate citations.
- decide temple rules.
- present generated interpretations as authoritative doctrine.

Human reviewers remain accountable for publication.

---

# 10. Metrics, analytics and experimentation

## 10.1 Event taxonomy

| Event | Trigger | Key properties |
|---|---|---|
| temple_search_submitted | User submits search | query type, language |
| temple_profile_viewed | Profile opens | temple id, source |
| language_selected | Language chosen | language, availability |
| story_depth_selected | Depth chosen | depth |
| chapter_opened | Chapter opens | chapter id, language |
| audio_started | User presses play | chapter id, language, offline flag |
| audio_completed | Audio reaches completion threshold | chapter id, completion percentage |
| chapter_completed | Meaningful completion threshold reached | chapter id, duration |
| content_download_started | Download begins | temple id, language, size |
| content_download_completed | Download completes | temple id, language |
| offline_story_opened | Story opened offline | content version |
| progress_resumed | User resumes | temple id, chapter id |
| content_issue_reported | Report submitted | issue category, severity |
| location_permission_choice | Permission accepted/declined | choice; do not log precise coordinates |
| nearby_suggestion_opened | User opens suggestion | temple id, trigger type |

## 10.2 Funnel

Search submitted  
→ Temple profile viewed  
→ Language selected  
→ Story started  
→ Chapter opened  
→ Meaningful chapter completed  
→ Curated experience completed  
→ Return / second story completed.

Analyse by:
- First-time vs repeat visitor.
- Language.
- Temple.
- Device / network quality.
- Online vs offline.
- Story depth.
- Accessibility settings.

## 10.3 Experiment backlog

| Experiment | Hypothesis | Variant | Primary metric | Guardrail |
|---|---|---|---|---|
| Chapter vs long-form story | Chapters improve meaningful completion | Structured chapters vs single long story | Meaningful completion rate | User-reported coherence |
| Audio-first vs text-first entry | Audio increases activation for some segments | Audio CTA prominent vs text CTA prominent | Story start and completion | Accessibility and audio failures |
| Quick vs standard intro | A shorter introduction reduces initial friction | Short intro vs standard intro | First chapter completion | Understanding score |
| Language selection timing | Early language choice improves comprehension | Onboarding choice vs profile-level choice | Language completion | Abandonment |
| Download prompt timing | Pre-visit download prompt increases offline success | Profile prompt vs before leaving flow | Download success and offline use | Storage complaints |
| Source transparency | Visible source/evidence labels improve trust | Labels visible vs details in expandable panel | Trust rating | Cognitive load |

Run experiments only after enough traffic and instrumentation quality exist. For a small pilot, use moderated usability tests and qualitative feedback rather than claiming statistical significance.

## 10.4 Qualitative outcome measurement

After a story, ask:
- Did this help you understand why the temple is significant?
- What is one thing you understand now that you did not before?
- Was anything confusing, inaccurate or disrespectful?
- Was the language and narration easy to follow?
- Did the experience respect the way you wanted to visit the temple?

---

# 11. Go-to-market and pilot plan

## 11.1 Pilot definition

**Candidate:** Kashi Vishwanath, Varanasi. This is a candidate, not a confirmed partnership or permission.  
**Languages:** Hindi and English, subject to research.  
**Pilot scope:** One complete temple story journey with reviewed chapters, text/audio, offline package, feedback and analytics.

## 11.2 Proposed pilot chapters

1. Introduction to Kashi and the temple.
2. Significance of Vishwanath and Lord Shiva.
3. The Jyotirlinga tradition (clearly attributed to religious tradition).
4. Temple history and documented historical events.
5. Architecture and heritage.
6. Rituals, traditions and festivals (attributed and reviewed).
7. The Ganga and sacred geography of Kashi.

Each chapter requires a source list, claim classification, expert review, language review and approved audio. This list is a content plan, not a completed historical account.

## 11.3 Pilot gates

**Gate 1 — Problem evidence**
- Interviews completed and synthesised.
- Repeated unmet need demonstrated.
- Target segment and JTBD selected.

**Gate 2 — Content trust**
- Source register complete.
- Claims classified.
- Reviewer roles and decisions recorded.
- Temple rules and visitor guidance verified from authoritative sources where possible.

**Gate 3 — Usability**
- Prototype tested with first-time and repeat visitors.
- Users can find a temple and start a story without assistance.
- Language and story depth are understandable.
- Phone-restriction scenario is clear.

**Gate 4 — Technical**
- Search, text, audio and offline flows pass acceptance tests.
- No automatic audio playback.
- Feedback reporting works.
- Analytics events are validated.
- Accessibility and privacy checks completed.

**Gate 5 — Controlled release**
- Small invited pilot.
- Monitor failures and content issues daily.
- Expand only when quality guardrails are met.

## 11.4 Distribution hypotheses

- QR codes or links from permitted visitor-information points, only with permission.
- Travel and heritage communities.
- Cultural educators and credible creators.
- Organic search for temple-specific stories.
- Partnerships with tourism or heritage organisations, subject to approval.

Do not place QR codes or promote phone use inside restricted temple areas.

---

# 12. Roadmap and execution

| Phase | Scope | Deliverables | Exit criteria |
|---|---|---|---|
| 0. Discovery | Interviews, survey, visitor information-journey audit, Kashi source and rule research | Research repository, personas, JTBD, opportunity map | Evidence-backed problem and target segment |
| 1. Content foundation | Temple schema, claims/sources, editorial workflow, sample chapters | CMS workflow and reviewed content set | Content can be reviewed, versioned and audited |
| 2. MVP build | Search, profile, chapters, Hindi/English, text/audio, offline, feedback | End-to-end pilot app | Acceptance criteria and reliability checks pass |
| 3. Pilot validation | Moderated tests and controlled release | Funnel, qualitative feedback, issue log | Meaningful completion and trust guardrails meet agreed thresholds |
| 4. Contextual experience | Optional nearby suggestions and permitted-area guidance | Location feature behind opt-in | Clear user value and privacy/site-rule compliance |
| 5. India expansion | More temples, languages and repeatable editorial operations | Multi-temple content pipeline | Content quality and operations scale sustainably |

## 12.1 Suggested 12-week execution hypothesis

| Weeks | Focus |
|---|---|
| 1–2 | User interviews, visitor information-journey audit, source discovery, pilot feasibility |
| 3 | Synthesis, personas, JTBD, problem framing and opportunity sizing |
| 4 | Solution concepts, prioritisation, user flows and prototype |
| 5 | Usability testing and scope lock |
| 6–7 | Content schema, editorial workflow and first reviewed chapter set |
| 8–10 | Build search, profile, chapter, language, audio and offline flows |
| 11 | QA, accessibility, analytics and content audit |
| 12 | Controlled pilot readiness and launch decision |

This is a planning estimate, not a commitment; content review and permissions may extend the timeline.

---

# 13. Launch readiness and post-launch operations

## 13.1 Launch checklist

- [ ] User research synthesis approved.
- [ ] Pilot temple selection justified.
- [ ] Temple rules checked and dated.
- [ ] All published claims have source provenance.
- [ ] Historical / traditional / belief classifications reviewed.
- [ ] Hindi and English content reviewed by language experts.
- [ ] Narration matches approved text.
- [ ] Offline downloads and playback tested.
- [ ] No auto-play behaviour.
- [ ] Location permission optional and privacy notice clear.
- [ ] Feedback and correction workflow operational.
- [ ] Accessibility and low-end Android tests completed.
- [ ] Analytics events validated.
- [ ] Incident and content takedown process documented.

## 13.2 Post-launch review cadence

**Daily during controlled pilot**
- Crashes, search failures, audio failures, download failures.
- Critical content reports.
- Any site-rule complaint.

**Weekly**
- Search-to-profile and profile-to-story funnel.
- Chapter completion by language and depth.
- Offline success.
- Qualitative feedback themes.
- Editorial correction turnaround.

**Monthly**
- North Star trend.
- Repeat use across temples.
- Content quality audit.
- Cost and time per reviewed chapter.
- Language coverage and reviewer capacity.
- Expansion decision.

## 13.3 Stop / rollback criteria

Immediately pause affected content or feature if:
- A credible report indicates serious historical or religious misrepresentation.
- Visitor guidance may encourage prohibited phone use.
- A privacy or security issue exposes location or personal data.
- Audio/text mismatch materially changes meaning.
- A critical content source is withdrawn or invalidated.

---

# 14. Open questions and decision log

## Decisions already agreed in the source-of-truth product repository

- India temple context for the current product scope.
- Audience: everyone, including first-time visitors and repeat devotees.
- Before visit, near temple only where permitted, and after visit.
- Text and immersive audio.
- Optional, privacy-conscious location; manual search always works.
- Never auto-play audio.
- Pre-visit offline downloads and post-visit continuation.
- Kashi Vishwanath is an initial pilot candidate, subject to research and permissions.
- Hindi and English are initial language candidates.
- Content must distinguish historical facts, traditional accounts, beliefs and interpretations.
- Human review and source traceability are mandatory.
- Product remains separate from all other projects.

## Open questions (must be validated)

1. Which visitor segment has the strongest unmet need?
2. What is the most valuable first story journey?
3. Which sources and reviewers are available for Kashi Vishwanath?
4. What are the current device and audio rules for different site areas?
5. Are Hindi and English sufficient for the first pilot?
6. Do users prefer narration, transcripts, illustrations or a combination?
7. Which accessibility requirements are essential at launch?
8. What is the true cost and turnaround time to create a reviewed chapter?
9. Does the product need accounts, or is local progress sufficient?
10. Is there willingness to pay for deeper content, and by whom?
11. Which distribution channels can be used without violating site rules?
12. What evidence is required before adding a second temple?

---

# 15. Fellowship submission evidence checklist

A credible NextLeap-style graduation project should include the evidence below, not just a polished product idea.

| Fellowship skill area | Evidence to produce |
|---|---|
| Systems thinking and business outcomes | Actor/action/entity map, business model hypotheses, system flow, KPI tree |
| Product discovery | Interview plan, anonymised notes, survey, JTBD, personas, journey maps |
| Problem framing | Problem statement, HMWs, assumptions, evidence table, opportunity sizing |
| Ideation and prioritisation | Multiple concepts, risk register, RICE/impact-effort rationale |
| Validation and design | Wireframes, clickable prototype, usability test plan and findings |
| Metrics and experimentation | Event taxonomy, funnel, North Star definition, experiment cards |
| PRD | Context, objective, scope, requirements, user stories, acceptance criteria, edge cases |
| Technical readiness | Architecture, entities, API outline, privacy and content governance |
| Roadmap and execution | Phased roadmap, dependencies, release gates and rollback criteria |
| Launch and learning | Pilot plan, dashboard, feedback loop, post-launch review |

**Integrity rule:** Mark every item as planned, in progress, completed or validated. Do not present proposed metrics, sample personas, assumptions or pilot hypotheses as measured outcomes.

---

# 16. Research evidence and editorial method

The first content set will use attributable, reviewable evidence. Research records must connect each public claim to a source, passage, source type, retrieval date, reviewer and approved language version.

## 16.1 Source hierarchy

1. Temple trust, temple authority and official temple publications where available.
2. Government district, tourism, archaeology and cultural department records.
3. Legislation, gazette notifications and official administrative records.
4. Peer-reviewed scholarship, academic books and archival catalogues.
5. Traditional texts, oral histories and local community accounts, clearly labelled as religious tradition or local memory and reviewed by qualified subject-matter experts.

## 16.2 Editorial controls

- Every factual statement has one or more source records.
- Religious belief and traditional narratives are attributed as tradition, not presented as independently verified historical events.
- Conflicting dates or claims are withheld from public chapters until resolved.
- Translations are separate versioned assets and require language review.
- Audio must match the approved text version.
- AI may help organise research or prepare draft language; it cannot invent sources, decide religious authority or publish unreviewed content.
- Critical corrections can pause or unpublish a chapter.

## 16.3 Initial Kashi research sources

- District Varanasi, Government of Uttar Pradesh — [Shree Kashi Vishvanath Temple](https://varanasi.nic.in/tourist-place/shri-kashi-vishwanath-temple/).
- Kashi Official Web Portal — [Shri Kashi Vishwanath](https://www.darshan.kashi.gov.in/listing-details/shri-kashi-vishwanath).
- Government of India, Ministry of Culture — [Rajya Sabha answer on the Kashi Vishwanath Corridor](https://sansad.in/getFile/annex/256/AU172.pdf?source=pqars#page=1).
- UNESCO World Heritage Centre — [Iconic Riverfront of the Historic City of Varanasi](https://whc.unesco.org/en/tentativelists/6526/).

The present structure's construction date is not used in the first story draft because official pages surfaced during research give differing dates. That claim remains in the editorial research queue until reconciled.

## Final product principle

Technology should help people understand and appreciate India's temples. It must not distract from worship, violate temple rules or replace the lived spiritual experience.


## Implementation evidence — 15 Dec 2026

The first working mobile vertical slice is available for review in [PR #1](https://github.com/sunilsraovasista/Temple-storytelling-companion/pull/1). It includes manual temple search, region filtering, temple profiles, three source-linked Kashi research-preview chapters, claim classification, a 14-language selector with pending translations clearly marked, user-triggered device text-to-speech and local offline chapter saving.

CI passed Expo package compatibility, Expo Doctor, TypeScript, story source/claim/language validation and Android bundle export.

### Release boundary
The Kashi text remains a research preview pending independent subject, cultural and language review. Location/proximity, recorded human narration, reviewed translations beyond the current English/Hindi preview, a full editorial CMS, temple-authority permissions and production content operations are not yet implemented. A passing CI run validates this code slice only; it is not a public launch or temple approval.
