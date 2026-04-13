// /src/shared/constants.js

export const UNIT_MAP = {
  b: "bytes",
  byte: "bytes",
  bytes: "bytes",

  kb: "kilobytes",
  kilobyte: "kilobytes",
  kilobytes: "kilobytes",

  mb: "megabytes",
  megabyte: "megabytes",
  megabytes: "megabytes",

  gb: "gigabytes",
  gigabyte: "gigabytes",
  gigabytes: "gigabytes",

  tb: "terabytes",
  terabyte: "terabytes",
  terabytes: "terabytes",

  pb: "petabytes",
  petabyte: "petabytes",
  petabytes: "petabytes"
};

export const UNITS = [
  { key: "bytes", name: "Bytes", abbr: "B", power: 0 },
  { key: "kilobytes", name: "Kilobytes", abbr: "KB", power: 1 },
  { key: "megabytes", name: "Megabytes", abbr: "MB", power: 2 },
  { key: "gigabytes", name: "Gigabytes", abbr: "GB", power: 3 },
  { key: "terabytes", name: "Terabytes", abbr: "TB", power: 4 },
  { key: "petabytes", name: "Petabytes", abbr: "PB", power: 5 }
];
