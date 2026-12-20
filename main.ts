/**
 * Entry for "Mom Just Learned to Text: The One-Liner".
 *
 * A brand new texter, all caps, signs off like a letter, and only
 * then notices her other daughter is in the group chat, typing.
 * This program checks the one-liner against the contest rules and
 * saves it where the judges expect to find it.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const momText =
  "HI SWEETIE IT'S MOM. YOU'RE MY FAVORITE, DON'T TELL YOUR SISTER. LOVE, MOM. WAIT, WHY IS YOUR SISTER TYPING?";
const destination = "/output/entry.txt";
const characterLimit = 120;

type Rule = {
  name: string;
  passes: (candidate: string) => boolean;
};

const rules: Rule[] = [
  {
    name: "at least one character long",
    passes: (candidate) => [...candidate].length >= 1,
  },
  {
    name: "no more than 120 characters long",
    passes: (candidate) => [...candidate].length <= characterLimit,
  },
  {
    name: "contains something besides whitespace",
    passes: (candidate) => /\S/u.test(candidate),
  },
  {
    name: "fits on exactly one line",
    passes: (candidate) => !/[\r\n\u2028\u2029]/u.test(candidate),
  },
  {
    name: "round-trips cleanly through UTF-8",
    passes: (candidate) =>
      new TextDecoder("utf-8", { fatal: true }).decode(
        new TextEncoder().encode(candidate),
      ) === candidate,
  },
];

function checkEveryRule(candidate: string): void {
  for (const rule of rules) {
    if (!rule.passes(candidate)) {
      throw new Error(`Entry failed rule: ${rule.name}.`);
    }
  }
}

function saveEntry(candidate: string): void {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, `${candidate}\n`, { encoding: "utf8" });
}

checkEveryRule(momText);
saveEntry(momText);

process.stdout.write(`${momText}\n`);
process.stdout.write(
  `Saved ${[...momText].length}/${characterLimit} characters to ${destination}\n`,
);
