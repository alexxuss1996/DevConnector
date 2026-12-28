const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;

export function isValidObjectId(value: string): boolean {
  return OBJECT_ID_RE.test(value);
}
