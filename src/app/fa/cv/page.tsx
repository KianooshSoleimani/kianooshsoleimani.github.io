import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import Link from "next/link";
import { cvFa, profile } from "@content";
import { CvView } from "@/components/CvView";
import { CV_DOCX_FA, CV_PDF_FA } from "@/lib/site";

const vazir = Vazirmatn({ subsets: ["arabic", "latin"], display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { absolute: `رزومه — ${profile.fa.fullName}` },
  description: profile.fa.description,
  alternates: { canonical: "/fa/cv/", languages: { en: "/cv/", fa: "/fa/cv/" } },
};

export default function PersianCvPage() {
  return (
    <main className={`${vazir.className} mx-auto max-w-[210mm] bg-bg px-5 py-8 sm:px-10 print:max-w-none print:p-0`} dir="rtl" lang="fa">
      <div className="no-print mb-8 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm">
        <Link href="/fa/" className="text-muted hover:text-fg">
          بازگشت به سایت ←
        </Link>
        <Link href="/cv/" className="text-muted hover:text-fg" lang="en" dir="ltr">
          English
        </Link>
        <span className="me-auto flex gap-2">
          <a href={CV_PDF_FA} className="rounded-md bg-accent px-3 py-1.5 text-white">
            PDF
          </a>
          <a href={CV_DOCX_FA} className="rounded-md border border-border px-3 py-1.5">
            Word
          </a>
        </span>
      </div>
      <CvView cv={cvFa} />
    </main>
  );
}
