const fs = require("node:fs");
const path = require("node:path");
require("dotenv").config();

const supportedProviders = ["postgresql", "mysql"];
const provider = process.env.DATABASE_PROVIDER || "postgresql";

if (!supportedProviders.includes(provider)) {
  console.error(
    `[prisma:prepare] Invalid DATABASE_PROVIDER "${provider}". Supported values: ${supportedProviders.join(", ")}`
  );
  process.exit(1);
}

const prismaDir = path.resolve(__dirname, "..", "prisma");
const sourceSchema = path.join(prismaDir, `schema.${provider}.prisma`);
const targetSchema = path.join(prismaDir, "schema.prisma");

if (!fs.existsSync(sourceSchema)) {
  console.error(`[prisma:prepare] Missing template schema file: ${sourceSchema}`);
  process.exit(1);
}

const schemaContent = fs.readFileSync(sourceSchema, "utf8");
const banner = `// AUTO-GENERATED FILE. Do not edit directly.\n// Generated from schema.${provider}.prisma by scripts/select-prisma-schema.js\n\n`;
fs.writeFileSync(targetSchema, banner + schemaContent);

console.log(`[prisma:prepare] Using DATABASE_PROVIDER=${provider}`);
console.log(`[prisma:prepare] Wrote ${path.relative(path.resolve(__dirname, ".."), targetSchema)}`);
