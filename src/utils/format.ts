/**
 * Formatuje liczbę zgodnie z polską typografią (spacja tysięczna, przecinek dziesiętny).
 */
export function formatPL(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  if (decimals === 0 || !decPart) {
    return formattedInt;
  }
  return `${formattedInt},${decPart}`;
}

/**
 * Formatuje liczbę bez wymuszania zer końcowych po przecinku (np. 3,5 zamiast 3,50).
 */
export function formatPLTrimmed(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(maxDecimals));
  const [intPart, decPart] = String(rounded).split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return decPart ? `${formattedInt},${decPart}` : formattedInt;
}
