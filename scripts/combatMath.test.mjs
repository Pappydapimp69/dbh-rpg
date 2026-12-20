import assert from "node:assert/strict";
import { physicalDamage, kiDamage, kiCost } from "../src/combatMath.js";
assert.equal(physicalDamage(20, 4), 20);
assert.equal(physicalDamage(20, 8), 10);
assert.equal(kiDamage(150, 0, 100), 0);
assert.equal(kiDamage(150, 100, 100), 10);
assert.equal(kiDamage(150, 50, 100), 5);
assert.equal(kiDamage(150, 200, 100), 10);
for (const maximum of [1, 10, 100, 1000, 1000000]) {
  const cost = kiCost(maximum);
  assert.ok(Math.abs(maximum / cost - 10) < 1e-9);
  for (const ratio of [0.01, 0.1, 0.5, 1, 2, 10]) {
    const damage = kiDamage(150, maximum * ratio, maximum);
    assert.ok(Number.isFinite(damage) && damage >= 0 && damage <= 10);
  }
}
assert.throws(() => physicalDamage(-1, 1), RangeError);
assert.throws(() => kiDamage(1, NaN, 1), RangeError);
assert.throws(() => kiCost(100, 0), RangeError);
console.log("Combat math regression checks passed");
