// Browser adaptation: physical and ki calculations remain separate.
function nonnegative(value) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError("Invalid combat value");
  return value;
}
export function physicalDamage(strength, defense) {
  return 4 * nonnegative(strength) / Math.max(1, nonnegative(defense));
}
export function kiDamage(ability, attackerPower, defenderPower) {
  const a = nonnegative(attackerPower), d = nonnegative(defenderPower);
  const k = nonnegative(ability);
  if (a === 0) return 0;
  return k * Math.min(1, a / Math.max(a, d)) / 15;
}
export function kiCost(maximum, fraction = 0.1) {
  if (!Number.isFinite(fraction) || fraction <= 0 || fraction > 1) throw new RangeError("Invalid cost fraction");
  return nonnegative(maximum) * fraction;
}
