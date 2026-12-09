import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about Wi-Fi passwords, written to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
const joke =
  "The Wi-Fi password is taped under the router: 'password123' was too hard for us to remember, too easy for the neighbours to guess.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
