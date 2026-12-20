// Pure power-state foundation. Not yet wired into gameplay.
export function powerState(base, multiplier = 1, fraction = 1) {
  if (![base, multiplier, fraction].every(Number.isFinite) || base < 0 || multiplier < 1) throw new RangeError("Invalid power state");
  const maximum = base * multiplier;
  return { base, multiplier, maximum, current: maximum * Math.max(0, Math.min(1, fraction)) };
}
export function changePowerForm(state, multiplier) {
  // Preserve absolute current power: switching forms must not refill resources.
  const next = powerState(state.base, multiplier, 0);
  return { ...next, current: Math.min(next.maximum, state.current) };
}
export function adjustPower(state, delta) {
  if (!Number.isFinite(delta)) throw new RangeError("Invalid power delta");
  return { ...state, current: Math.max(0, Math.min(state.maximum, state.current + delta)) };
}
