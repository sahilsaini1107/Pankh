import { cpSync } from "node:fs";

for (const dir of [".next/static", "public"]) {
  cpSync(dir, ".next/standalone/" + dir, { recursive: true });
}
