import fs from "node:fs";
import dotenv from "dotenv";

if (fs.existsSync(".env.local")) {
  dotenv.config({ path: ".env.local" });
}

const required = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
  "R2_PUBLIC_BASE_URL",
];

const forbiddenPublicSecrets = [
  "NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_R2_SECRET_ACCESS_KEY",
  "NEXT_PUBLIC_R2_ACCESS_KEY_ID",
];

const missing = required.filter((key) => !process.env[key]);

const exposedSecrets = forbiddenPublicSecrets.filter((key) => process.env[key]);

console.log("\nBBB Demo Preflight Check\n");

if (missing.length > 0) {
  console.log("Missing required environment variables:");
  missing.forEach((key) => console.log(`- ${key}`));
} else {
  console.log("All required environment variables are present.");
}

if (exposedSecrets.length > 0) {
  console.log("\nDanger: secret values are exposed as NEXT_PUBLIC variables:");
  exposedSecrets.forEach((key) => console.log(`- ${key}`));
} else {
  console.log("No forbidden public secret variables found.");
}

console.log("\nDemo route checklist:");
console.log("- /");
console.log("- /directory");
console.log("- /business/[slug]");
console.log("- /login");
console.log("- /signup");
console.log("- /user/dashboard");
console.log("- /owner/dashboard");
console.log("- /admin/dashboard");

if (missing.length > 0 || exposedSecrets.length > 0) {
  console.log("\nPreflight failed.\n");
  process.exit(1);
}

console.log("\nPreflight passed.\n");
