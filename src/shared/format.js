// /src/shared/format.js

export function trimTrailingZeros(str) {
  if (!str.includes(".")) return str;
  return str.replace(/\.?0+$/, "");
}

export function isEffectivelyInteger(num) {
  return Math.abs(num - Math.round(num)) < 1e-12;
}

export function formatScientific(num) {
  for (let decimals = 0; decimals <= 6; decimals++) {
    const sci = num.toExponential(decimals);
    const [rawMantissa, exponent] = sci.split("e");
    const mantissa = trimTrailingZeros(rawMantissa);
    const candidate = `${mantissa}e${exponent}`;

    if (decimals === 0) {
      const rounded = Number(rawMantissa);
      if (rounded !== 0) {
        return candidate;
      }
    }

    if (decimals > 0) {
      const nextSci = num.toExponential(decimals + 1);
      const [nextRawMantissa] = nextSci.split("e");
      const nextMantissa = trimTrailingZeros(nextRawMantissa);

      if (mantissa === nextMantissa) {
        return candidate;
      }
    }
  }

  return trimTrailingZeros(num.toExponential(1));
}

export function formatRegular(num) {
  if (isEffectivelyInteger(num)) {
    return String(Math.round(num));
  }

  for (let decimals = 1; decimals <= 12; decimals++) {
    const fixed = num.toFixed(decimals);
    const trimmed = trimTrailingZeros(fixed);

    if (trimmed !== "0" && trimmed !== "-0") {
      return trimmed;
    }
  }

  return trimTrailingZeros(num.toFixed(12));
}

export function formatNumberForDisplay(num) {
  if (!Number.isFinite(num)) return String(num);
  if (Object.is(num, -0) || num === 0) return "0";
  if (isEffectivelyInteger(num)) return String(Math.round(num));

  const abs = Math.abs(num);

  if (abs >= 1e15 || abs < 1e-6) {
    return formatScientific(num);
  }

  return formatRegular(num);
}
