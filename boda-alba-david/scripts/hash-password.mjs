// Uso: node scripts/hash-password.mjs "contraseña"
import { createHash } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Uso: node scripts/hash-password.mjs "contraseña"');
  process.exit(1);
}
console.log(createHash("sha256").update(password.trim().toLowerCase()).digest("hex"));
