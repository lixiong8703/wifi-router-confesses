// Gate validation, mirroring kit/RULES.txt: UTF-8 text of 1 to 280
// characters, not only whitespace, one line. Stricter local checks keep the
// entry rendering identically everywhere.

export const MIN_CHARS = 1;
export const MAX_CHARS = 280;

export function validate(line: string): string[] {
  const errors: string[] = [];
  const chars = [...line].length; // Unicode code points, as the gate counts
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    errors.push(`character count ${chars} outside gate range ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) errors.push("entry must be exactly one line");
  if (line.trim().length === 0) errors.push("entry must not be blank");
  if (line !== line.trim()) errors.push("entry must not have leading/trailing whitespace");
  if (/ {2,}/.test(line)) errors.push("entry must not contain runs of spaces");
  if (/https?:\/\/|www\.|\S+\.(com|net|org|io|fun)\b/i.test(line)) {
    errors.push("entry must not contain a link");
  }
  if (/\{\{|\}\}|<[^>]+>|\bTODO\b|\bplaceholder\b|\blorem\b/i.test(line)) {
    errors.push("entry must not contain a placeholder");
  }
  if (/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\ufeff]/.test(line)) {
    errors.push("entry must not contain control or format characters");
  }
  if (/[^\x20-\x7e]/.test(line)) errors.push("entry must be plain printable ASCII");
  // One sentence, as the brief demands: sentence-ending punctuation may
  // appear only once, as the final character. The champion's two semicolons
  // carry its three beats (not a crash / I quit / the eleven-replay
  // evidence and verdict) inside that single sentence.
  const endings = line.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(line)) {
    errors.push("entry must be exactly one sentence ending in . ! or ?");
  }
  return errors;
}

export function assertValid(line: string): void {
  const errors = validate(line);
  if (errors.length > 0) {
    console.error(`wifi-router-confesses: ${errors.join("; ")}`);
    process.exit(1);
  }
}
