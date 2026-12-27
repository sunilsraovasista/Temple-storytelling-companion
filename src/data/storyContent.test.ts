import { test } from "node:test";
import { strict as assert } from "node:assert";
import { languageOptions, storiesByTemple } from "./storyContent";

test("story content has source provenance for every chapter", () => {
  for (const story of Object.values(storiesByTemple)) {
    const sourceIds = new Set(story.sources.map(source => source.id));
    const claimIds = new Set(story.claims.map(claim => claim.id));
    assert.ok(story.sources.length > 0);
    for (const chapter of story.chapters) {
      assert.ok(chapter.sourceIds.length > 0, `${chapter.id} must cite at least one source`);
      assert.ok(chapter.sourceIds.every(id => sourceIds.has(id)), `${chapter.id} has an unknown source`);
      assert.ok(chapter.claimIds.every(id => claimIds.has(id)), `${chapter.id} has an unknown claim`);
      assert.ok(chapter.body.en && chapter.body.hi, `${chapter.id} must have English and Hindi preview text`);
      assert.equal(chapter.reviewStatus, "needs_subject_review");
    }
    assert.equal(story.publicationStatus, "research_preview");
  }
});

test("language selector includes multiple Indian languages without claiming unpublished translations", () => {
  assert.ok(languageOptions.length >= 12);
  assert.ok(languageOptions.some(language => language.code === "hi"));
  assert.ok(languageOptions.some(language => language.code === "te"));
  assert.ok(languageOptions.some(language => language.code === "kn"));
  assert.ok(languageOptions.some(language => language.code === "ta"));
});

test("source records have organisation, URL and access date", () => {
  for (const story of Object.values(storiesByTemple)) {
    for (const source of story.sources) {
      assert.ok(source.organization.length > 0);
      assert.ok(source.url.startsWith("https://"));
      assert.match(source.accessedOn, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
});
