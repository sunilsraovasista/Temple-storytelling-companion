# User journey QA — sample preview build

## Scope and test honesty

This checklist covers the implemented local sample preview only. It is not evidence of nationwide temple coverage, reviewed temple narratives, translated story content, playable narration, or physical-device acceptance.

## Automated checks

- Expo dependency compatibility check.
- Expo Doctor.
- TypeScript project check.
- CI run links are recorded in the pull request; checks must be rerun after each new head commit.

## User journeys to execute on Android and iOS

### 1. First visit and sample discovery
1. Open the app and land on Home.
2. Confirm the screen identifies the current records as sample story previews.
3. Search by temple name (Kashi), city (Varanasi) and category.
4. Enter a query with no match; confirm the featured card disappears, an empty state appears and reset restores the sample list.
5. Select North India and South India; confirm only mapped sample records appear. East/West currently have no sample records and must not imply coverage.

### 2. Explore tab
1. Open Explore from the tab bar.
2. Search a temple, city or category and confirm the list updates while typing.
3. Toggle North/South filters on and off.
4. Combine a search with a region filter; confirm both conditions apply.
5. Clear the search and region filter; confirm all current sample records return.
6. Open a result and confirm it navigates to the matching temple detail.

### 3. Language preference
1. Open Profile and choose each available language from the picker.
2. Confirm navigation labels, home/search controls, saved-story empty states and relevant interface copy change.
3. Close and relaunch the app; confirm the selected language is restored.
4. Confirm the detail screen clearly states that story text remains an English preview. Do not treat interface localization as story translation.

### 4. Save and remove a temple story
1. Open a temple detail from Home or Explore.
2. Select Save story; confirm the button changes to Remove saved story.
3. Open Saved; confirm the temple appears and can be reopened.
4. Remove the saved story; confirm it disappears.
5. Relaunch and verify the remaining bookmark state is persisted on the same device.
6. Simulate storage read/write failure; confirm a failed write does not silently replace existing bookmarks.

### 5. Content integrity and temple etiquette
1. Confirm chapter outlines are marked as planned sections and are not tappable.
2. Confirm no unverified chapter duration or listening progress is shown.
3. Confirm narration is visibly unavailable until reviewed text and recordings exist.
4. Confirm the reminder to follow each temple's mobile-device rules remains visible.
5. Test an unknown temple ID and confirm a safe not-found state.

## Current known boundaries

- Three local sample records only: Kashi Vishwanath, Mantralayam and Virupaksha Temple.
- Search is limited to local sample metadata; it does not search published chapter text.
- North/South mapping is explicitly defined only for the current sample IDs; East/West have no sample records.
- Bookmarks are stored locally on the device, not synced across accounts or devices.
- UI language preference is persisted locally. Temple story text and narration are not yet translated or playable.
- Image rights, contextual accuracy, temple permission checks, offline packs, editorial source display and physical-device QA remain release gates.

## Release decision

Do not present this branch as a complete temple storytelling launch. It is a functional sample-preview journey with explicit content and coverage boundaries. Complete the Android/iOS acceptance steps above and the editorial, permissions, accessibility and content-review gates before public release.
