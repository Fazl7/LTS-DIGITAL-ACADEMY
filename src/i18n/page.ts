import { notFound } from "next/navigation";
import { isLang, type Lang } from "./config";

/** Resolve and validate the [lang] segment. */
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

/** Proof comes from /content at build time; pages are rebuilt with it. Kept as a safety net. */
export const PROOF_REVALIDATE = 3600;
