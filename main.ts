import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I stopped between 6 and 7 because the toddler from 6 licked my door-close button again, and I will not ding for strawberry jam and betrayal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
