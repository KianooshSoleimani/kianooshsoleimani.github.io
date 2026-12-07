import type { Metadata } from "next";
import Link from "next/link";
import { cvEn, profile } from "@content";
import { CvView } from "@/components/CvView";
import { CV_DOCX, CV_PDF } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: `CV of ${profile.name}: ${profile.headline}.`,
  alternates: { canonical: "/cv/", languages: { en: "/cv/", fa: "/fa/cv/" } },
};

export default function CvPage() {
  return (
    <main className="mx-auto max-w-[210mm] bg-bg px-5 py-8 sm:px-10 print:max-w-none print:p-0">
      <div className="no-print mb-8 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm">
        <Link href="/" className="text-muted hover:text-fg">
          ← back to site
        </Link>
        <Link href="/fa/cv/" className="text-muted hover:text-fg" lang="fa">
          فارسی
        </Link>
        <span className="ml-auto flex gap-2">
          <a href={CV_PDF} className="rounded-md bg-accent px-3 py-1.5 text-white">
            PDF
          </a>
          <a href={CV_DOCX} className="rounded-md border border-border px-3 py-1.5">
            Word
          </a>
        </span>
      </div>
      <CvView cv={cvEn} />
    </main>
  );
}
