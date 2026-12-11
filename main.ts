import * as fs from "fs";
import * as path from "path";

// One-line joke: skipping the goodbye text for the charger sprint.
const joke =
  "At 1%, I skip the goodbye text and sprint to the charger like it's the last person who ever loved me back.";

const outputDir = "/output";
const outputPath = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, joke + "\n", "utf-8");
