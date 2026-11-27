import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { APIRoute } from "astro";
import { resumeUrl } from "../data/career";

// Keep previously published downloads usable with one maintained resume.
export function getStaticPaths() {
  const filenames = [
    "Eric Martin - May 2026 Resume",
    "Eric Martin - Resume 2026",
    "Eric Martin - Resume 2026.docx",
    "Eric Martin - Resume June 2026",
    "Eric Martin - RevOps Resume",
    "Eric Martin 2026 Resume - Technical Solutions & Systems Lead",
    // Some static servers preserve the escaped ampersand from the original public link.
    "Eric Martin 2026 Resume - Technical Solutions %26 Systems Lead",
    "Eric Martin 2026 Resume",
    "Eric Martin Resume August 2026",
    "Eric Martin Resume - October",
    "resume",
  ];
  return filenames.map((legacyResume) => ({ params: { legacyResume } }));
}

export const GET: APIRoute = async () => {
  const filename = decodeURIComponent(resumeUrl.slice(1));
  const bytes = await readFile(resolve("public", filename));
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "application/pdf" } });
};
