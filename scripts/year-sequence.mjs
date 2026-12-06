// A route's numeric years normally run without a hole. Ireland is the one
// system in the registry whose sequence deliberately has no numbered fourth
// year: Transition Year sits between Third and Fifth Year and is optional.
//
// Keep this rule in one place. The gate and the engine suite must agree on
// exactly when a missing 4 is legitimate, or one can pass a route the other
// rejects.
export function contiguousNumbers(numbers) {
  if (numbers.length < 2) return true;
  const sorted = [...numbers].sort((a, b) => a - b);
  return sorted[sorted.length - 1] - sorted[0] + 1 === sorted.length;
}

export function allowsTransitionYearGap(labels, numbers, phase) {
  if (contiguousNumbers(numbers) || numbers.length < 2) return false;
  const sorted = [...numbers].sort((a, b) => a - b);
  const missing = [];
  for (let n = sorted[0]; n <= sorted[sorted.length - 1]; n++) {
    if (!numbers.includes(n)) missing.push(n);
  }
  if (missing.length !== 1 || missing[0] !== 4) return false;
  const phaseOf = (label) => String(label).replace(/\d+/g, "").replace(/[º°]|st|nd|rd|th/gi, " ").replace(/\s+/g, " ").trim().toLowerCase();
  const index = labels.findIndex((label) => /^transition year$/i.test(String(label).trim()));
  if (index < 1 || index >= labels.length - 1) return false;
  if (phaseOf(labels[index - 1]) !== phase || phaseOf(labels[index + 1]) !== phase) return false;
  const before = Number((labels[index - 1].match(/\d+/) ?? [])[0]);
  const after = Number((labels[index + 1].match(/\d+/) ?? [])[0]);
  return before === 3 && after === 5;
}
