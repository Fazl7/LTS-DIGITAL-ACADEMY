import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrototypePage, type PrototypeState } from "@/components/prototype/PrototypePage";
import { isDirection } from "@/design/tokens";
import { PALETTES, type PaletteId } from "@/design/palettes";
import { answersFromParams } from "@/lib/checker/engine";


export async function generateMetadata({ params }: PageProps<"/prototypes/[direction]">): Promise<Metadata> {
  const { direction } = await params;
  return { title: `Prototype: ${direction.replace("-", " ")}` };
}

export default async function Page({ params, searchParams }: PageProps<"/prototypes/[direction]">) {
  const { direction } = await params;
  if (!isDirection(direction)) notFound();
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);

  const start = one("start");
  const theme = one("theme");
  const palette = one("palette");
  const state: PrototypeState = {
    lang: one("lang") === "ml" ? "ml" : "en",
    theme: theme === "dark" || theme === "light" ? theme : undefined,
    palette: (PALETTES as readonly string[]).includes(palette ?? "") ? (palette as PaletteId) : undefined,
    start: start === "8" || start === "10" || start === "12" || start === "degree" ? start : undefined,
    answers: answersFromParams(sp),
  };

  return <PrototypePage direction={direction} state={state} />;
}
