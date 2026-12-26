import assert from "node:assert/strict";
import test from "node:test";

import {
  generateUniquePetId,
  getOrCreateScenarioPetId,
} from "../../support/utils/random-utils.js";

test("generated pet IDs are positive safe integers with a large numeric range", () => {
  const petIds = Array.from({ length: 250 }, () => generateUniquePetId());

  for (const petId of petIds) {
    assert.equal(Number.isSafeInteger(petId), true);
    assert.ok(petId > 0);
    assert.ok(petId >= 1_000_000_000_000);
  }

  assert.equal(new Set(petIds).size, petIds.length);
});

test("each scenario World retains its own pet ID", () => {
  const firstScenario = { scenarioPetId: null };
  const secondScenario = { scenarioPetId: null };

  const firstId = getOrCreateScenarioPetId(firstScenario);
  const secondId = getOrCreateScenarioPetId(secondScenario);

  assert.equal(getOrCreateScenarioPetId(firstScenario), firstId);
  assert.equal(getOrCreateScenarioPetId(secondScenario), secondId);
  assert.notEqual(firstId, secondId);
});
