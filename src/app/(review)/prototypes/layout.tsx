import type { Metadata } from "next";
import "../../globals.css";
import "../../v3.css";
import { siteViewport } from "@/i18n/meta";

/** Phase 1–2 review pages. Never indexed; removed before launch (launch checklist). */
export const metadata: Metadata = {
  title: { default: "Review build", template: "%s · Review · Live to Smile" },
  robots: { index: false, follow: false },
};
export const viewport = siteViewport;

export default function ReviewLayout({ children }: LayoutProps<"/prototypes">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
