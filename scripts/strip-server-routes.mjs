import { rmSync, existsSync } from "node:fs";

for (const dir of ["app/api", "app/admin", "app/llms.txt", "app/llms-full.txt"]) {
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true });
    console.log("removed", dir);
  }
}
