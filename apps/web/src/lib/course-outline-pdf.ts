/**
 * Minimal hand-rolled PDF generator for WHYTRL course outlines.
 * No external dependency: builds a valid multi-page PDF 1.4 document with
 * Helvetica text, correct xref offsets and escaped strings.
 */
import type { Course } from "@/data/courses";
import { courseCategories } from "@/data/courses";
import type { CourseResource } from "@/data/course-resources";

const PAGE_W = 595; // A4 points
const PAGE_H = 842;
const MARGIN = 56;
const MAX_CHARS = 92;

const ROADMAPS: Record<Course["category"], string[]> = {
  languages: [
    "Setup and first program: tools, editor, running code",
    "Core syntax: variables, types, operators, input/output",
    "Control flow: conditions, loops, functions",
    "Data structures: collections, strings, files",
    "Error handling and debugging habits",
    "Object-oriented / functional patterns used in practice",
    "Standard library tour and useful packages",
    "Build a small real project end to end",
    "Testing, code quality and next steps",
  ],
  web: [
    "How the web works: browser, server, HTTP basics",
    "Project setup and development workflow",
    "Core concepts and building blocks",
    "Data handling: forms, APIs, state",
    "Styling, layout and responsive design",
    "Authentication and security basics",
    "Testing and debugging",
    "Deploy a real project and share it",
    "Performance, SEO and next steps",
  ],
  mobile: [
    "Setup: SDK, emulator/device, first app",
    "UI building blocks and layout",
    "Navigation and app structure",
    "State management and data storage",
    "Networking: APIs, JSON, offline behaviour",
    "Device features: camera, location, notifications",
    "Testing on real devices",
    "Build, sign and publish basics",
    "Polish: performance and store readiness",
  ],
  data: [
    "Foundations: concepts, maths you actually need",
    "Tools setup and data handling",
    "Exploring and cleaning data",
    "Core methods and models, step by step",
    "Training, evaluating and improving results",
    "Visualising and explaining findings",
    "A complete project with real data",
    "Pitfalls, ethics and responsible use",
    "Portfolio and next steps",
  ],
  tools: [
    "What the tool is for and where it fits",
    "Install and first configuration",
    "Everyday commands / workflows",
    "Working with real projects safely",
    "Automation and best practices",
    "Troubleshooting common problems",
    "Team workflow and collaboration",
    "Advanced features worth knowing",
    "Next steps and certifications path",
  ],
  design: [
    "Foundations and key principles",
    "Tools and workflow setup",
    "Core techniques with guided practice",
    "Studying good examples critically",
    "A complete project from brief to delivery",
    "Feedback, iteration and presentation",
    "Portfolio building",
    "Working with clients and teams",
    "Next steps and specialisation",
  ],
  security: [
    "Security foundations: threats, risk and defence in depth",
    "Lab setup: safe, legal practice environment",
    "Core concepts and common attack patterns",
    "Tools of the trade, hands on",
    "Detection, logging and response basics",
    "Hardening real systems step by step",
    "A complete guided scenario end to end",
    "Ethics, law and responsible disclosure",
    "Certifications path and next steps",
  ],
  core: [
    "Foundations and key vocabulary",
    "Core concepts with worked examples",
    "Problem solving practice, step by step",
    "How it connects to real software",
    "Common pitfalls and how to avoid them",
    "Deeper theory where it matters",
    "A small project applying the ideas",
    "Interview-style questions and revision",
    "Next steps and further reading",
  ],
};

function esc(s: string): string {
  return s
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text: string, width = MAX_CHARS): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > width) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

interface Line {
  text: string;
  size: number;
  bold?: boolean;
  gapBefore?: number;
  color?: [number, number, number];
}

export function courseOutlineLines(
  course: Course,
  resources: CourseResource[],
): Line[] {
  const category =
    courseCategories.find((c) => c.id === course.category)?.en ?? "";
  const lines: Line[] = [
    { text: "WHYTRL", size: 13, bold: true, color: [0.04, 0.35, 0.75] },
    { text: "Why Technology And Research Labs", size: 10 },
    {
      text: `${course.name} - Course Outline`,
      size: 22,
      bold: true,
      gapBefore: 22,
    },
    {
      text: `Category: ${category}  |  One of 186 subjects in the WHYTRL course catalogue`,
      size: 11,
      gapBefore: 8,
    },
    {
      text: "Ask why first, then build how. This outline shows a practical learning path; pace and scope are agreed with you directly - we do not publish fixed prices or durations here.",
      size: 11,
      gapBefore: 14,
    },
    { text: "What you will learn", size: 15, bold: true, gapBefore: 20 },
  ];
  ROADMAPS[course.category].forEach((topic, i) => {
    lines.push({ text: `${i + 1}. ${topic}`, size: 11.5, gapBefore: i ? 5 : 8 });
  });
  lines.push({
    text: "Free PDFs and official resources",
    size: 15,
    bold: true,
    gapBefore: 22,
  });
  if (resources.length === 0) {
    lines.push({
      text: "See the course page for current resource links.",
      size: 11,
      gapBefore: 8,
    });
  }
  for (const r of resources) {
    lines.push({
      text: `- ${r.title} (${r.kind.toUpperCase()}, ${r.language}) - ${r.source}`,
      size: 11,
      gapBefore: 8,
    });
    for (const u of wrap(r.url, 96)) {
      lines.push({ text: `  ${u}`, size: 9.5 });
    }
  }
  lines.push(
    { text: "Talk to WHYTRL", size: 15, bold: true, gapBefore: 22 },
    {
      text: "Email: officialwhytrl@gmail.com  |  ইমেইল: officialwhytrl@gmail.com  |  Web: whytrl.vercel.app",
      size: 11,
      gapBefore: 8,
    },
    {
      text: "All product names and logos belong to their respective owners. External resources are linked to their original publishers; WHYTRL does not host copies of third-party books.",
      size: 9.5,
      gapBefore: 14,
    },
  );
  return lines;
}

/** Render outline lines to PDF bytes. Exported for tests. */
export function renderPdf(lines: Line[]): Uint8Array {
  // Paginate
  const pages: { line: Line; y: number }[][] = [];
  let page: { line: Line; y: number }[] = [];
  let y = PAGE_H - MARGIN;
  for (const line of lines) {
    const wrapped = wrap(line.text, Math.floor(MAX_CHARS * (11 / line.size)));
    wrapped.forEach((text, wi) => {
      const h = line.size * 1.45 + (wi === 0 ? (line.gapBefore ?? 0) : 0);
      if (y - h < MARGIN) {
        pages.push(page);
        page = [];
        y = PAGE_H - MARGIN;
      }
      y -= h;
      page.push({ line: { ...line, text }, y });
    });
  }
  if (page.length) pages.push(page);

  const objects: string[] = [];
  const add = (body: string) => {
    objects.push(body);
    return objects.length; // 1-based object number
  };
  // Reserve: 1 catalog, 2 pages, 3 font regular, 4 font bold; page objects after.
  const pageObjNums = pages.map((_, i) => 5 + i * 2);
  const contentObjNums = pages.map((_, i) => 6 + i * 2);
  add("<< /Type /Catalog /Pages 2 0 R >>");
  add(
    `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pages.length} >>`,
  );
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  pages.forEach((p, i) => {
    add(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNums[i]} 0 R >>`,
    );
    const stream = p
      .map(({ line, y: ly }) => {
        const [r, g, b] = line.color ?? [0.08, 0.12, 0.2];
        return `BT /${line.bold ? "F2" : "F1"} ${line.size} Tf ${r} ${g} ${b} rg ${MARGIN} ${ly.toFixed(1)} Td (${esc(line.text)}) Tj ET`;
      })
      .join("\n");
    add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefAt = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`;
  return new TextEncoder().encode(pdf);
}

export function courseOutlinePdf(
  course: Course,
  resources: CourseResource[],
): Uint8Array {
  return renderPdf(courseOutlineLines(course, resources));
}
