// Run with: node --test tests/*.test.mts  (no database or build needed)
import assert from "node:assert/strict";
import { test } from "node:test";

import { agesFrom, fitsAge, NOTES, safetyNotes } from "../lib/store/safety.ts";

const notes = (name: string, category = "Skincare & Face") => safetyNotes(name, category);

test("adult items say so", () => {
  for (const name of ["Body Wax Strips, 100", "Eyelash Curler", "Cuticle Nipper", "Dermaplane Razor, 6", "Blackhead Remover Set, 3", "Hair Dye Brush & Bowl Set"]) {
    assert.equal(notes(name).adult, true, name);
    assert.ok(notes(name).notes.includes(NOTES.adult), name);
  }
});

test("things that go on the skin ask for a patch test, their tools do not", () => {
  for (const name of ["Pimple Patches, 36", "Nose Blackhead Strips, 12", "Gentle hand cream", "Lip & Cheek Tint", "Full-cover nail wraps"]) {
    assert.ok(notes(name).notes.includes(NOTES.patch), name);
  }
  for (const name of ["Silicone face mask applicator", "Silk Sleep Mask", "Soft cosmetic brush pair", "Decorative patch pack", "Hair Oil Applicator"]) {
    assert.equal(notes(name).notes.includes(NOTES.patch), false, name);
  }
});

test("small pieces and whole small-piece departments warn about under-3s", () => {
  assert.ok(notes("Large DIY bead kit", "Journaling & Crafts").notes.includes(NOTES.small));
  assert.ok(notes("Slow-rise squishy toy", "Fun & Fidgets").notes.includes(NOTES.small));
  assert.deepEqual(notes("Earring display stand", "Jewelry & Charms").notes, []);
  assert.deepEqual(notes("Bow gel pen", "Stationery & Study").notes, []);
});

test("ages are read from the description and matched to the youngest of a group", () => {
  assert.deepEqual(agesFrom("A pretty pen. Suggested for ages 8 to 16."), [8, 16]);
  assert.equal(agesFrom("No age here"), null);
  assert.equal(agesFrom(null), null);
  assert.equal(fitsAge([10, 16], 8), false);
  assert.equal(fitsAge([10, 16], 10), true);
  assert.equal(fitsAge([8, 12], 13), false);
  assert.equal(fitsAge(undefined, 8), false);
});
