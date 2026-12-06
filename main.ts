import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const entryBytes = readFileSync(new URL("./line.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(entryBytes);
  const line = source.slice(0, -1);

  if (!source.endsWith("\n")) {
    throw new Error("line.txt must end with exactly one LF.");
  }

  if (line.trim().length === 0) {
    throw new Error("line.txt must contain non-whitespace text.");
  }

  if (/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(line)) {
    throw new Error(
      "line.txt must be a single line without control, formatting, or line-separator characters before its final LF.",
    );
  }

  const codePointCount = [...line].length;

  if (codePointCount > 140) {
    throw new Error(
      `line.txt contains ${codePointCount} Unicode code points; maximum is 140.`,
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (
      outputDirectory.length === 0 ||
      !statSync(outputDirectory, { throwIfNoEntry: false })?.isDirectory()
    ) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, entryBytes, { mode: 0o644 });
    // Enforce readability even with a restrictive umask or an existing file.
    chmodSync(outputFile, 0o644);
  }

  process.stdout.write(entryBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce entry.txt: ${detail}\n`);
  process.exitCode = 1;
}
