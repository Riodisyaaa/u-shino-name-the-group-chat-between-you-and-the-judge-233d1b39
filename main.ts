import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Name the Group Chat Between You and the Judge AI".
// The joke is the judge's typing indicator: always about to speak,
// never quite delivering the verdict. One fixed string, written
// byte-identically on every run, so the output is deterministic.
const ENTRY = "the judge is typing…";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
