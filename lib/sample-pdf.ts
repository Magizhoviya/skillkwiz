/**
 * Lightweight, zero-dependency valid PDF 1.4 generator for browser & Node.
 * Generates clean, well-formatted sample/dummy PDF documents for downloads
 * and View Report actions (clearly labeled as sample/demo output).
 */

export interface PdfSection {
  heading?: string;
  lines: string[];
}

export interface PdfDocumentOptions {
  title: string;
  subtitle?: string;
  badge?: string;
  sections: PdfSection[];
  footer?: string;
}

function escapePdfText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildPdfString(doc: PdfDocumentOptions): string {
  const pageWidth = 612; // Letter width (pt)
  const pageHeight = 792; // Letter height (pt)
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const commands: string[] = [];

  // Header band (#00418d)
  commands.push("0 0.255 0.553 rg");
  commands.push(`0 ${pageHeight - 104} ${pageWidth} 104 re f`);

  // Accent bar (#f73e5d & #f6c648)
  commands.push("0.969 0.243 0.365 rg");
  commands.push(`0 ${pageHeight - 110} ${pageWidth * 0.65} 6 re f`);
  commands.push("0.965 0.776 0.282 rg");
  commands.push(`${pageWidth * 0.65} ${pageHeight - 110} ${pageWidth * 0.35} 6 re f`);

  // Brand + Title in header
  commands.push("BT");
  commands.push("/F2 11 Tf");
  commands.push("0.965 0.776 0.282 rg");
  commands.push(`1 0 0 1 ${marginX} ${pageHeight - 34} Tm`);
  commands.push(`(${escapePdfText("SKILLKWIZ  |  VERIFIED SKILLS, SIMPLIFIED HIRING")}) Tj`);

  commands.push("/F2 20 Tf");
  commands.push("1 1 1 rg");
  commands.push(`1 0 0 1 ${marginX} ${pageHeight - 62} Tm`);
  commands.push(`(${escapePdfText(doc.title.slice(0, 48))}) Tj`);

  if (doc.subtitle) {
    commands.push("/F1 11 Tf");
    commands.push("0.85 0.91 1 rg");
    commands.push(`1 0 0 1 ${marginX} ${pageHeight - 84} Tm`);
    commands.push(`(${escapePdfText(doc.subtitle.slice(0, 76))}) Tj`);
  }
  commands.push("ET");

  let cursorY = pageHeight - 138;

  // Optional notice badge
  if (doc.badge) {
    commands.push("0.941 0.965 1 rg");
    commands.push(`${marginX} ${cursorY - 10} ${contentWidth} 26 re f`);
    commands.push("0 0.255 0.553 RG 0.8 w");
    commands.push(`${marginX} ${cursorY - 10} ${contentWidth} 26 re S`);
    commands.push("BT");
    commands.push("/F2 9.5 Tf");
    commands.push("0 0.255 0.553 rg");
    commands.push(`1 0 0 1 ${marginX + 12} ${cursorY - 1} Tm`);
    commands.push(`(${escapePdfText(doc.badge.slice(0, 82))}) Tj`);
    commands.push("ET");
    cursorY -= 38;
  }

  // Sections
  for (const section of doc.sections) {
    if (cursorY < 86) break;

    if (section.heading) {
      commands.push("BT");
      commands.push("/F2 12.5 Tf");
      commands.push("0 0.255 0.553 rg");
      commands.push(`1 0 0 1 ${marginX} ${cursorY} Tm`);
      commands.push(`(${escapePdfText(section.heading)}) Tj`);
      commands.push("ET");

      commands.push("0.765 0.875 1 RG 1 w");
      commands.push(`${marginX} ${cursorY - 6} m ${pageWidth - marginX} ${cursorY - 6} l S`);
      cursorY -= 22;
    }

    commands.push("BT");
    commands.push("/F1 10.2 Tf");
    commands.push("0.18 0.2 0.24 rg");

    for (const rawLine of section.lines) {
      const wrapped = wrapLine(rawLine, 82);
      for (const line of wrapped) {
        if (cursorY < 72) break;
        commands.push(`1 0 0 1 ${marginX + 4} ${cursorY} Tm`);
        commands.push(`(${escapePdfText(line)}) Tj`);
        cursorY -= 15;
      }
      cursorY -= 2;
    }

    commands.push("ET");
    cursorY -= 14;
  }

  // Footer band
  commands.push("0.93 0.94 0.96 RG 0.8 w");
  commands.push(`${marginX} 52 m ${pageWidth - marginX} 52 l S`);
  commands.push("BT");
  commands.push("/F1 8.5 Tf");
  commands.push("0.42 0.45 0.5 rg");
  commands.push(`1 0 0 1 ${marginX} 36 Tm`);
  const footerText =
    doc.footer ??
    "SkillKwiz  |  5th Block, Jayanagar, Bangalore 560041  |  info@skillkwiz.com  |  +91-9740377330";
  commands.push(`(${escapePdfText(footerText)}) Tj`);
  commands.push(`1 0 0 1 ${marginX} 23 Tm`);
  commands.push(
    `(${escapePdfText(
      "SAMPLE / DEMO DOCUMENT generated for preview purposes only. Not an official assessment record."
    )}) Tj`
  );
  commands.push("ET");

  const streamContent = commands.join("\n") + "\n";

  // Build PDF objects with exact byte offsets
  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return pdf;
}

export function downloadPdfDocument(filename: string, doc: PdfDocumentOptions): void {
  const pdfString = buildPdfString(doc);
  const blob = new Blob([pdfString], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface CandidateReportInput {
  name: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
}

export function downloadCandidateReport(candidate: CandidateReportInput): void {
  const safeName = candidate.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const skillBreakdownLines = candidate.skills.map((skill, idx) => {
    const score = Math.max(70, Math.min(96, candidate.percentile + ((idx % 3) - 1) * 4));
    const barCount = Math.round(score / 5);
    const bar = "#".repeat(barCount) + "-".repeat(20 - barCount);
    const level = score >= 85 ? "Advanced" : score >= 75 ? "Proficient" : "Intermediate";
    return `${skill.padEnd(14, " ")}  [${bar}]  ${score}%  (${level})`;
  });

  downloadPdfDocument(`skillkwiz-report-${safeName}.pdf`, {
    title: "Candidate Skill Report",
    subtitle: `${candidate.name}  -  Sample Assessment Summary  (${dateStr})`,
    badge: "SAMPLE / DEMO REPORT  -  Generated locally for preview purposes only",
    sections: [
      {
        heading: "Candidate Summary",
        lines: [
          `Candidate Name       : ${candidate.name}`,
          `Organization / Tag   : ${candidate.company}`,
          `Location             : ${candidate.location}`,
          `Overall Percentile   : ${candidate.percentile}th Percentile`,
          `Report Generated On  : ${dateStr}`,
          `Authentication Note  : Demo sample (no live biometric verification performed)`,
        ],
      },
      {
        heading: "Skill-by-Skill Evaluation (Sample Scores)",
        lines: skillBreakdownLines,
      },
      {
        heading: "Assessment Environment Overview",
        lines: [
          "Testing Format       : Secure Content-Aware Assessment Center (Demo Record)",
          "Identity Verification: Multi-layer ID validation workflow (Sample Placeholder)",
          "Integrity Status     : Verified in Demo Dataset",
          "Recommendation       : Ready for next-stage hiring discussion (Sample Output)",
        ],
      },
      {
        heading: "About SkillKwiz",
        lines: [
          "SkillKwiz seeks to benchmark people's skills in their chosen profession through",
          "authenticated skill assessments conducted in secure centers. Our objective is to",
          "provide accurate insights into the skill levels of your current and prospective",
          "workforce - replacing guesswork with clear, structured data.",
        ],
      },
    ],
  });
}
