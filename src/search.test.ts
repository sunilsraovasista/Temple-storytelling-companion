import assert from "node:assert/strict";
import test from "node:test";
import { temples } from "./data/temples";
import { filterTemples, getTempleRegions } from "./search";

test("search matches temple name and place", () => {
  assert.ok(filterTemples(temples, "Kashi").some(temple => temple.id === "kashi"));
  assert.ok(filterTemples(temples, "Varanasi").some(temple => temple.id === "kashi"));
});

test("region and search filters combine", () => {
  const results = filterTemples(temples, "temple", "North India");
  assert.ok(results.length > 0);
  assert.ok(results.every(temple => temple.region === "North India"));
});

test("unknown search returns an empty result", () => {
  assert.deepEqual(filterTemples(temples, "no-such-temple-987"), []);
});

test("region options only include regions with sample records", () => {
  assert.deepEqual(getTempleRegions(temples).sort(), [...new Set(temples.map(item => item.region))].sort());
});
