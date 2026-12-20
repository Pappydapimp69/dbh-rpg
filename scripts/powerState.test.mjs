import assert from "node:assert/strict";
import { powerState, changePowerForm, adjustPower } from "../src/powerState.js";

const base = powerState(100);
assert.equal(base.current, 100);
const transformed = changePowerForm(base, 4);
assert.equal(transformed.maximum, 400);
assert.equal(transformed.current, 100);
assert.equal(transformed.base, 100);
const charged = adjustPower(transformed, 500);
assert.equal(charged.current, 400);
const reverted = changePowerForm(charged, 1);
assert.equal(reverted.current, 100);
assert.equal(changePowerForm(reverted, 4).current, 100);
assert.equal(adjustPower(transformed, -500).current, 0);
assert.equal(base.current, 100);
assert.throws(() => powerState(-1), RangeError);
assert.throws(() => adjustPower(base, NaN), RangeError);
console.log("Power state regression checks passed");
