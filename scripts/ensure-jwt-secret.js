const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const envPath = path.resolve(__dirname, "..", ".env");
const PLACEHOLDER = "replace-with-a-secure-secret";

const generateSecret = () => crypto.randomBytes(48).toString("base64url");

const shouldReplaceSecret = (value) =>
  !value || value.trim() === "" || value.trim() === PLACEHOLDER || value.trim().length < 16;

if (!fs.existsSync(envPath)) {
  console.warn("[env:prepare] .env file not found. Skipping JWT_SECRET generation.");
  process.exit(0);
}

const raw = fs.readFileSync(envPath, "utf8");
const lines = raw.split(/\r?\n/);

let found = false;
let changed = false;

const updatedLines = lines.map((line) => {
  if (!line.startsWith("JWT_SECRET=")) {
    return line;
  }

  found = true;
  const currentValue = line.slice("JWT_SECRET=".length);
  if (!shouldReplaceSecret(currentValue)) {
    return line;
  }

  changed = true;
  return `JWT_SECRET=${generateSecret()}`;
});

if (!found) {
  changed = true;
  updatedLines.push(`JWT_SECRET=${generateSecret()}`);
}

if (!changed) {
  console.log("[env:prepare] JWT_SECRET already configured.");
  process.exit(0);
}

fs.writeFileSync(envPath, updatedLines.join("\n"));
console.log("[env:prepare] JWT_SECRET generated and written to .env");
