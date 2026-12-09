// Best Excuse Wins — writes one excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I opened it for one tiny tweak and resurfaced three hours later: twelve files renamed, desktop alphabetized, deadline missed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
