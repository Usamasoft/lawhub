import path from "path";

export const CONTENT_ROOT = path.join(process.cwd(), "content");

export function includeDrafts(): boolean {
  return process.env.INCLUDE_DRAFTS === "true";
}
