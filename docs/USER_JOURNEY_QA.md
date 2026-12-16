# User journey QA — integrated story and language build

## Scope and evidence

This build combines source-linked Kashi research-preview chapters and offline chapter reading with the multilingual interface foundation, searchable sample temple catalogue and temple-story bookmarks. It is a working product slice, not a public launch. The UI language and story content language are separate preferences.

## User journeys

### 1. Home and Explore
1. Open Home without granting location permission.
2. Search Kashi by temple name, Varanasi by place and a known category.
3. Enter a non-matching term; verify the featured card is hidden and the empty state offers reset.
4. Select North India or South India; verify the current sample records filter correctly.
5. Open Explore, combine a search query with a region filter, clear both and open a temple profile.
6. Confirm no result is described as a verified nationwide directory.

### 2. Interface language
1. Open Profile and choose each of the 12 available UI languages.
2. Verify tab labels, Home/Explore controls, saved library headings and reader actions update.
3. Restart the app and verify the UI-language preference persists.
4. Verify a change to the UI language does not claim that story content has been translated.

### 3. Story content language
1. Open the Kashi research-preview story.
2. Select English and Hindi where a reviewed draft exists.
3. Select a language whose chapter text is pending; verify the app explains that the translation is unavailable and does not silently substitute another language.
4. Change the UI language and verify the content-language selection remains a separate control.

### 4. Save and reopen
1. Save the Kashi temple story from its profile.
2. Save one chapter for offline reading.
3. Open Saved and verify both the temple story and chapter appear in their separate sections.
4. Reopen the temple story and chapter from Saved.
5. Remove each item independently and verify it disappears.
6. Restart the app and verify saved items remain on the same device.

### 5. Read and listen
1. Open a source-linked chapter.
2. Inspect claim labels and source links.
3. Start device text-to-speech manually; stop it manually.
4. Verify audio never starts automatically and the UI identifies device TTS as distinct from recorded narration.
5. Save the chapter text and verify it remains available offline.

### 6. Content integrity and temple etiquette
1. Confirm Kashi is labelled a research preview pending subject, cultural and language review.
2. Confirm each chapter displays its source links and claim context.
3. Confirm Mantralayam and Hampi-related stories remain in research until their content is reviewed.
4. Confirm the reminder to follow each temple's phone-use rules is visible.
5. Verify no location permission is required to search, read or open saved content.

## Automated checks

- Story-content unit tests using Node test runner.
- Shared Home/Explore search and region-filter tests for temple name, place, combined filters and no-result behavior.
- Expo dependency compatibility check.
- Expo Doctor.
- TypeScript typecheck.
- CI must pass on the exact integration branch head before any merge.

## Known limitations

- Kashi currently has three source-linked research-preview chapters; these are not final editorial approvals.
- Only English and Hindi chapter drafts are currently available. Other content-language options remain pending review.
- UI language preference supports 12 Indian languages; this does not mean every story has been translated.
- Audio is device text-to-speech, not professionally recorded narration.
- Saved stories and chapters are local to the device; no cross-device account sync.
- Mantralayam and Hampi-related content is still in research.
- No location/proximity functionality or offline audio download is implemented.
- Physical Android/iOS acceptance, accessibility testing, editorial approval, temple permissions and media rights verification remain outstanding.

## Release decision

Do not describe this build as launch-ready. It combines the reviewed-content workflow and multilingual UI foundation, but still requires device acceptance, content approval, permissions and production data/security operations.
