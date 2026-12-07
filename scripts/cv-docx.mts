/**
 * Builds out/Kianoosh-Soleimani-CV.docx (English) and -fa.docx (Persian, RTL)
 * from the same CvData the web pages use. ATS-safe: no tables, no text boxes,
 * real headings, real bullet lists, fonts every Word install has.
 */
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, LevelFormat, Packer, Paragraph, TabStopType, TextRun } from "docx";
import { cvEn, cvFa } from "../content/cv";
import type { CvData } from "../content/cv";

const OUT = join(process.cwd(), "out");
const MUTED = "5B6472";
const ACCENT = "166534";
const INK = "111827";
const RIGHT_TAB = 10466; // A4 width 11906 − 2×720 margins

function build(cv: CvData) {
  const fa = cv.lang === "fa";
  const FONT = fa ? "Tahoma" : "Calibri";
  const rtl = fa ? { bidirectional: true } : {};
  const run = (t: string, o: Partial<{ bold: boolean; size: number; color: string; italics: boolean }> = {}) =>
    new TextRun({ text: t, font: FONT, size: o.size ?? 20, bold: o.bold, color: o.color ?? INK, italics: o.italics, rightToLeft: fa });
  const link = (label: string, href: string) =>
    new ExternalHyperlink({ children: [new TextRun({ text: label, font: "Calibri", size: 19, color: ACCENT, underline: {} })], link: href });
  const para = (children: (TextRun | ExternalHyperlink)[], after = 40, before = 0, extra: object = {}) =>
    new Paragraph({ ...rtl, spacing: { before, after, line: 276 }, children, ...extra });
  const heading = (t: string) =>
    new Paragraph({
      ...rtl,
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 280, after: 100 },
      keepNext: true,
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "D1D5DB", space: 3 } },
      children: [run(fa ? t : t.toUpperCase(), { bold: true, size: fa ? 22 : 18, color: ACCENT })],
    });
  const bullet = (t: string) => para([run(t)], 50, 0, { numbering: { reference: "bullets", level: 0 } });
  const strip = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const sep = () => new TextRun({ text: "   ·   ", font: "Calibri", size: 19, color: "9CA3AF" });

  // Title row: English puts the date on a right tab; Persian puts it on its own muted line (tab stops mirror in RTL).
  const titleRow = (left: string, company: string | null, date: string) =>
    fa
      ? [
          para([run(left, { bold: true, size: 22 }), ...(company ? [run("  ·  ", { color: MUTED }), run(company, { bold: true, size: 22 })] : [])], 0, 160, { keepNext: true }),
          para([run(date, { color: MUTED, size: 19 })], 10, 0, { keepNext: true }),
        ]
      : [
          new Paragraph({
            tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
            spacing: { before: 160, after: 10 },
            keepNext: true,
            children: [
              run(left, { bold: true, size: 22 }),
              ...(company ? [run("  ·  ", { color: MUTED, size: 22 }), run(company, { bold: true, size: 22 })] : []),
              new TextRun({ text: `\t${date}`, font: FONT, size: 19, color: MUTED }),
            ],
          }),
        ];

  const contact: (TextRun | ExternalHyperlink)[] = [
    link(cv.contact.email, `mailto:${cv.contact.email}`),
    sep(),
    link(strip(cv.contact.website), cv.contact.website),
    sep(),
    link(strip(cv.contact.github), cv.contact.github),
    sep(),
    link(strip(cv.contact.linkedin), cv.contact.linkedin),
  ];

  const links = (ls: { label: string; href: string }[]) => ls.flatMap((l) => [new TextRun({ text: "   ", font: FONT }), link(l.label, l.href)]);

  return new Document({
    creator: cv.name,
    title: `${cv.name} — ${fa ? "رزومه" : "CV"}`,
    description: cv.headline,
    styles: {
      default: { document: { run: { font: FONT, size: 20 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 44, bold: true } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 20, bold: true } },
      ],
    },
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "•",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 240 } }, run: { color: ACCENT } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: { page: { margin: { top: 800, right: 850, bottom: 800, left: 850 } } },
        children: [
          new Paragraph({ ...rtl, heading: HeadingLevel.HEADING_1, spacing: { after: 40 }, children: [run(cv.name, { bold: true, size: 44 })] }),
          para([run(cv.headline, { bold: true, size: 23, color: ACCENT })], 60),
          para([run(cv.meta.join("   ·   "), { color: MUTED, size: 19 })], 20),
          new Paragraph({
            ...rtl,
            spacing: { after: 140 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 8 } },
            children: contact,
          }),

          heading(cv.labels.summary),
          para([run(cv.summary)], 60),

          heading(cv.labels.experience),
          ...cv.roles.flatMap((r) => [
            ...titleRow(r.title, r.company, r.period),
            para([run(`${r.location} — ${r.context}`, { color: MUTED, size: 18, italics: !fa })], 50),
            ...r.bullets.map(bullet),
          ]),

          heading(cv.labels.skills),
          ...cv.skills.map((g) => para([run(`${g.label}: `, { bold: true }), new TextRun({ text: g.items.join(", "), font: "Calibri", size: 20, color: INK })], 50)),

          heading(cv.labels.projects),
          ...cv.projects.map((p) => para([run(p.name, { bold: true }), run(`  ${p.meta}`, { color: MUTED, size: 18 }), ...links(p.links)], 50, 0, { numbering: { reference: "bullets", level: 0 } })),

          heading(cv.labels.openSource),
          ...cv.openSource.map((p) => para([run(p.name, { bold: true }), run(` — ${p.description}`), ...links(p.links)], 50, 0, { numbering: { reference: "bullets", level: 0 } })),

          heading(cv.labels.education),
          ...cv.education.flatMap((e) => [
            ...titleRow(e.degree, null, e.period),
            para([run(`${e.school}${e.thesis ? ` — ${cv.labels.thesis}: ${e.thesis}` : ""}`, { color: MUTED, size: 18 })], 50),
          ]),

          heading(cv.labels.certifications),
          ...cv.certifications.map(bullet),
          heading(cv.labels.languages),
          para([run(cv.languages.join("   ·   "))], 40),
        ],
      },
    ],
  });
}

mkdirSync(OUT, { recursive: true });
for (const [cv, name] of [
  [cvEn, "Kianoosh-Soleimani-CV.docx"],
  [cvFa, "Kianoosh-Soleimani-CV-fa.docx"],
] as const) {
  const file = join(OUT, name);
  writeFileSync(file, await Packer.toBuffer(build(cv)));
  console.log(`wrote ${file} (${(statSync(file).size / 1024).toFixed(0)} KB)`);
}
