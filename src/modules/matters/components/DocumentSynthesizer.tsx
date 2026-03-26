"use client";

import React, { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Download, FileDown } from "lucide-react";
import jsPDF from "jspdf";

interface SynthesisExportProps {
  label: string;
  body: string;
}

/**
 * Utility component to generate a professional PDF document from a legal perspective synthesis.
 */
export const DocumentSynthesizer = ({ label, body }: SynthesisExportProps) => {
  const executeExport = useCallback(() => {
    const doc = new jsPDF();
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();
    const pad = 24;
    const contentWidth = width - 2 * pad;
    let cursorY = pad;

    // Brand and Header
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(161, 161, 170); // neutral-400
    doc.text("COMMERCIAL CONFIDENTIAL | JUSTICE MIND AI", pad, cursorY);
    cursorY += 10;

    // Subject
    doc.setFontSize(22);
    doc.setTextColor(24, 24, 27); // neutral-900
    const wrappedLabel = doc.splitTextToSize(label.toUpperCase(), contentWidth);
    wrappedLabel.forEach((l: string) => {
      doc.text(l, pad, cursorY);
      cursorY += 10;
    });
    
    // Metadata
    doc.setFontSize(9);
    doc.setTextColor(113, 113, 122); // neutral-500
    doc.text(`SYNTHESIS DATE: ${new Date().toLocaleDateString("en-IN")}`, pad, cursorY);
    cursorY += 10;

    // Rule Line
    doc.setDrawColor(212, 212, 216); // neutral-200
    doc.setLineWidth(0.5);
    doc.line(pad, cursorY, width - pad, cursorY);
    cursorY += 15;

    // Body Content Analysis
    doc.setFontSize(11);
    doc.setTextColor(63, 63, 70); // neutral-700
    doc.setFont("helvetica", "normal");

    const segments = body.split("\n");

    segments.forEach((seg) => {
      if (seg.startsWith("# ")) {
        cursorY += 5;
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(180, 83, 9); // amber-600
        const header = seg.replace(/^# /, "");
        const wrapped = doc.splitTextToSize(header, contentWidth);
        wrapped.forEach((line: string) => {
          if (cursorY > height - pad) { doc.addPage(); cursorY = pad; }
          doc.text(line, pad, cursorY);
          cursorY += 10;
        });
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(63, 63, 70);
      } else if (seg.startsWith("## ")) {
        cursorY += 4;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(39, 39, 42); // neutral-800
        const header = seg.replace(/^## /, "");
        const wrapped = doc.splitTextToSize(header.toUpperCase(), contentWidth);
        wrapped.forEach((line: string) => {
          if (cursorY > height - pad) { doc.addPage(); cursorY = pad; }
          doc.text(line, pad, cursorY);
          cursorY += 8;
        });
        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(63, 63, 70);
      } else if (seg.startsWith("- ")) {
        const item = seg.replace(/^- /, "• ");
        const wrapped = doc.splitTextToSize(item, contentWidth - 6);
        wrapped.forEach((line: string, idx: number) => {
          if (cursorY > height - pad) { doc.addPage(); cursorY = pad; }
          doc.text(line, pad + (idx === 0 ? 0 : 6), cursorY);
          cursorY += 7;
        });
      } else if (seg.trim() !== "") {
        const wrapped = doc.splitTextToSize(seg, contentWidth);
        wrapped.forEach((line: string) => {
          if (cursorY > height - pad) { doc.addPage(); cursorY = pad; }
          doc.text(line, pad, cursorY);
          cursorY += 7;
        });
      } else {
        cursorY += 4;
      }
    });

    // Pagination
    const total = doc.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(161, 161, 170);
      doc.text(`DOC REF: JM-AI-${i}/${total} | CONFIDENTIAL PRELIMINARY PERSPECTIVE`, pad, height - 12);
    }

    const safeName = `JusticeMind-Perspective-${label.substring(0, 20).replace(/[^a-zA-Z0-9]/g, "-")}.pdf`;
    doc.save(safeName);
  }, [label, body]);

  return (
    <Button
      onClick={executeExport}
      className="h-12 px-8 rounded-2xl bg-neutral-900 border border-neutral-800 text-white font-black shadow-2xl hover:bg-neutral-800 transition-all flex items-center gap-3 active:scale-95"
    >
      <FileDown className="w-5 h-5 text-amber-500" />
      Export Legal Draft
    </Button>
  );
};
