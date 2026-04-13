// /src/shared/app.js

import { UNIT_MAP, UNITS } from "./constants.js";
import { escapeHtml, escapeJsSingleQuoted } from "./escape.js";
import { formatNumberForDisplay } from "./format.js";

function buildConversions(value, normalizedUnit) {
  const inputUnit = UNITS.find((unit) => unit.key === normalizedUnit);
  const bytes = value * Math.pow(2, 10 * inputUnit.power);

  return UNITS.map((unit) => {
    const divisor = Math.pow(2, 10 * unit.power);
    const converted = bytes / divisor;
    const isInput = unit.key === normalizedUnit;

    return {
      key: unit.key,
      name: unit.name,
      abbr: unit.abbr,
      isInput,
      value: isInput
        ? formatNumberForDisplay(value)
        : formatNumberForDisplay(converted)
    };
  });
}

function renderPage({ rawValue, normalizedUnit, conversions, errorMessage }) {
  const optionsHtml = UNITS.map((unit) => {
    const selected = unit.key === normalizedUnit ? "selected" : "";
    return `<option value="${unit.key}" ${selected}>${unit.name} (${unit.abbr})</option>`;
  }).join("");

  const rowsHtml = conversions.length
    ? conversions
        .map((row) => {
          const unitLabel = `${row.name} (${row.abbr})`;
          const safeValue = escapeHtml(row.value);
          const safeCopyValue = escapeJsSingleQuoted(row.value);

          return `
            <tr class="${row.isInput ? "row-input" : ""}">
              <td class="cell-unit">${escapeHtml(unitLabel)}</td>
              <td class="cell-value-wrap">
                <div class="value-actions">
                  <div class="value-text">${safeValue}</div>
                  <button type="button" class="copy-btn" onclick="copyValue('${safeCopyValue}', this)">Copy</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("")
    : `
      <tr>
        <td colspan="2" class="empty-state">Enter a value and select a unit to convert.</td>
      </tr>
    `;

  const errorHtml = errorMessage
    ? `<div class="error">${escapeHtml(errorMessage)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Data Size Converter</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #f6f7fb; color: #111827; }
    .page { max-width: 980px; margin: 0 auto; padding: 28px 20px 48px; }
    .title { margin: 0 0 24px; text-align: center; font-size: 40px; line-height: 1.1; font-weight: 800; color: #111827; }
    .form-wrap { max-width: 860px; margin: 0 auto 20px; }
    .form-row { display: grid; grid-template-columns: minmax(0, 1fr) 260px 140px; gap: 14px; align-items: center; }
    .input, .select, .submit-btn, .copy-btn { border-radius: 14px; border: 1px solid #cfd5e3; font-size: 16px; line-height: 1.2; }
    .input, .select { width: 100%; height: 56px; padding: 0 18px; background: #ffffff; color: #111827; outline: none; }
    .input:focus, .select:focus { border-color: #7c8db5; box-shadow: 0 0 0 3px rgba(124, 141, 181, 0.14); }
    .submit-btn { height: 56px; padding: 0 20px; font-weight: 800; font-size: 16px; background: #08152e; color: #ffffff; cursor: pointer; }
    .submit-btn:hover { background: #10203f; }
    .error { max-width: 860px; margin: 0 auto 18px; padding: 12px 14px; border-radius: 12px; border: 1px solid #fecaca; background: #fef2f2; color: #b91c1c; font-size: 14px; font-weight: 600; }
    .table-card { max-width: 860px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 24px rgba(17, 24, 39, 0.05); }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    th, td { padding: 20px 22px; border-bottom: 1px solid #e5e7eb; vertical-align: middle; }
    tr:last-child td { border-bottom: 0; }
    th { background: #f9fafb; font-size: 14px; font-weight: 800; color: #374151; text-transform: uppercase; letter-spacing: 0.04em; }
    th:first-child, td:first-child { width: 36%; text-align: left; }
    th:last-child, td:last-child { width: 64%; text-align: left; }
    .row-input { background: #f8fafc; }
    .cell-unit { text-align: left; font-size: 16px; font-weight: 700; color: #111827; }
    .cell-value-wrap { text-align: left; }
    .value-actions { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; }
    .value-text { flex: 1 1 auto; min-width: 0; text-align: left; font-size: 16px; font-weight: 700; color: #111827; word-break: break-word; overflow-wrap: anywhere; }
    .copy-btn { flex: 0 0 auto; height: 42px; min-width: 88px; padding: 0 14px; background: #ffffff; color: #111827; font-weight: 700; font-size: 15px; cursor: pointer; white-space: nowrap; margin-left: auto; }
    .copy-btn:hover { background: #f9fafb; }
    .copy-btn.copied { border-color: #86efac; background: #f0fdf4; color: #166534; }
    .empty-state { text-align: center !important; color: #6b7280; font-size: 16px; padding: 28px 20px; }
    @media (max-width: 900px) {
      .title { font-size: 36px; }
      .form-wrap, .table-card, .error { max-width: 100%; }
      .form-row { grid-template-columns: minmax(0, 1fr) 220px 130px; }
    }
    @media (max-width: 760px) {
      .page { padding: 20px 14px 36px; }
      .title { font-size: 30px; margin-bottom: 18px; }
      .form-row { grid-template-columns: 1fr; }
      .input, .select, .submit-btn { height: 52px; font-size: 16px; }
      th, td { padding: 16px 14px; }
      .cell-unit, .value-text { font-size: 15px; }
      .value-actions { gap: 10px; align-items: flex-start; flex-direction: column; }
      .copy-btn { height: 40px; min-width: 88px; font-size: 14px; margin-left: 0; }
    }
  </style>
</head>
<body>
  <div class="page">
    <h1 class="title">Data Size Converter</h1>
    ${errorHtml}
    <div class="form-wrap">
      <form method="GET">
        <div class="form-row">
          <input class="input" type="number" name="value" min="0" step="any" placeholder="Enter a value" value="${escapeHtml(rawValue)}" />
          <select class="select" name="unit">
            ${optionsHtml}
          </select>
          <button class="submit-btn" type="submit">Convert</button>
        </div>
      </form>
    </div>
    <div class="table-card">
      <table>
        <thead>
          <tr><th>Unit</th><th>Value</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
  </div>
  <script>
    async function copyValue(value, button) {
      try {
        await navigator.clipboard.writeText(value);
        var originalText = button.textContent;
        button.textContent = "Copied";
        button.classList.add("copied");
        setTimeout(function () {
          button.textContent = originalText;
          button.classList.remove("copied");
        }, 1200);
      } catch (error) {
        button.textContent = "Failed";
        setTimeout(function () {
          button.textContent = "Copy";
        }, 1200);
      }
    }
  </script>
</body>
</html>`;
}

export function handleRequest(requestUrl) {
  const url = new URL(requestUrl);
  const rawValue = url.searchParams.get("value") || "";
  const rawUnit = (url.searchParams.get("unit") || "bytes").toLowerCase();

  const normalizedUnit = UNIT_MAP[rawUnit] || "bytes";
  const numericValue = Number(rawValue);

  let errorMessage = "";
  let conversions = [];

  if (rawValue !== "") {
    if (!Number.isFinite(numericValue) || numericValue < 0) {
      errorMessage = "Value must be a non-negative number.";
    } else {
      conversions = buildConversions(numericValue, normalizedUnit);
    }
  }

  return renderPage({
    rawValue,
    normalizedUnit,
    conversions,
    errorMessage
  });
}
