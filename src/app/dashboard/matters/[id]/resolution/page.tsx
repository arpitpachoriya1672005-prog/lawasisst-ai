"use client";

import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { DocumentSynthesizer } from "@/modules/matters/components/DocumentSynthesizer";
import { ArrowLeft, Scale, Calendar, ShieldCheck, CheckCircle, Info } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { composeStyles } from "@/core/utils/styling.utils";

interface MatterRecord {
  id: string;
  subject: string;
  stage: "active" | "finalized";
  resolution?: string;
  timestamp: string;
}

/**
 * Professional presentation of the synthesized legal perspective for a finalized inquiry.
 */
export default function ResolutionPortal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: matterId } = use(params);
  const navigation = useRouter();
  const [record, setRecord] = useState<MatterRecord | null>(null);
  const [isSyncing, setIsSyncing] = useState(true);

  useEffect(() => {
    fetchMatterData();
  }, [matterId]);

  const fetchMatterData = async () => {
    try {
      const resp = await fetch(`/api/inquiries/${matterId}`);
      const payload = await resp.json();
      if (payload.success) {
        if (!payload.matter.resolution) {
          navigation.push(`/dashboard/matters/${matterId}`);
          return;
        }
        setRecord(payload.matter);
      } else {
        navigation.push("/dashboard");
      }
    } catch (err) {
      console.error("Inquiry fetch failure:", err);
      navigation.push("/dashboard");
    } finally {
      setIsSyncing(false);
    }
  };

  const renderSynthesis = (content: string) => {
    const segments = content.split("\n");
    const buffer: JSX.Element[] = [];
    let idx = 0;

    segments.forEach((seg) => {
      if (seg.startsWith("# ")) {
        buffer.push(
          <header key={idx++} className="mt-10 mb-6 group">
            <h1 className="text-3xl font-display font-black text-neutral-900 group-hover:text-amber-600 transition-colors tracking-tight">
              {seg.replace(/^# /, "")}
            </h1>
            <div className="w-16 h-1.5 bg-neutral-900 rounded-full mt-2 group-hover:bg-amber-500 transition-colors" />
          </header>
        );
      } else if (seg.startsWith("## ")) {
        buffer.push(
          <div key={idx++} className="mt-8 mb-4 flex items-center gap-3">
             <div className="w-1 h-6 bg-amber-500 rounded-full shadow-lg shadow-amber-500/20" />
             <h2 className="text-xl font-black text-neutral-800 uppercase tracking-tighter">
                {seg.replace(/^## /, "")}
             </h2>
          </div>
        );
      } else if (seg.startsWith("- ")) {
        buffer.push(
          <li key={idx++} className="ml-6 my-2 text-neutral-600 font-medium list-none flex items-start gap-2">
            <span className="text-amber-500 mt-1">•</span>
            {seg.replace(/^- /, "")}
          </li>
        );
      } else if (seg.trim() === "") {
        buffer.push(<div key={idx++} className="h-4" />);
      } else {
        buffer.push(
          <p key={idx++} className="text-neutral-600 font-medium leading-[1.8] mb-4">
            {seg}
          </p>
        );
      }
    });

    return buffer;
  };

  if (isSyncing) {
    return (
      <div className="h-screen flex items-center justify-center bg-neutral-50 font-sans">
        <Loader2 className="w-12 h-12 text-neutral-900 animate-spin" />
      </div>
    );
  }

  if (!record) return null;

  return (
    <div className="min-h-screen bg-neutral-50/50">
      <SiteHeader />
      
      <main className="container mx-auto max-w-5xl px-6 pt-32 pb-24">
        {/* Navigation & Actions */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <Link href="/dashboard">
             <Button variant="ghost" className="group rounded-2xl h-12 px-6 hover:bg-white font-bold text-neutral-600 hover:text-neutral-900 transition-all border border-transparent hover:border-neutral-100">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Dashboard
             </Button>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-green-50 border border-green-100 flex items-center gap-2">
               <ShieldCheck className="w-4 h-4 text-green-600" />
               <span className="text-[10px] font-black uppercase tracking-widest text-green-700">Perspectives Finalized</span>
            </div>
            {record.resolution && (
              <DocumentSynthesizer label={record.subject} body={record.resolution} />
            )}
          </div>
        </div>

        {/* Matter Summary Card */}
        <Card className="mb-12 border-neutral-100 bg-white shadow-2xl shadow-neutral-200/50 rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-10">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-20 h-20 rounded-3xl bg-neutral-900 flex items-center justify-center shadow-2xl shadow-neutral-300 transition-all hover:scale-105">
                <Scale className="w-10 h-10 text-amber-500" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-5xl font-display font-black text-neutral-900 tracking-tighter mb-4 leading-tight">
                  {record.subject}
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-xs font-black uppercase tracking-widest text-neutral-400">
                  <div className="flex items-center gap-2 group cursor-help">
                    <Calendar className="w-4 h-4 group-hover:text-amber-500 transition-colors" />
                    INQUIRY OPENED: {new Date(record.timestamp).toLocaleDateString("en-IN")}
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    SYNTHESIS PHASE COMPLETE
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Synthesis Perspective Container */}
        <Card className="border-neutral-100 bg-white shadow-2xl shadow-neutral-200/50 rounded-[3rem] overflow-hidden">
          <CardContent className="p-10 md:p-16">
            <header className="flex items-center justify-between gap-6 mb-12">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                    <Scale className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-neutral-900 tracking-tight leading-none mb-1">Legal Perspective</h3>
                    <p className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">Engine Synthesis Output</p>
                  </div>
               </div>
            </header>
            
            <Separator className="bg-neutral-50 mb-12" />
            
            <ScrollArea className="max-h-[80vh] px-2">
              <article className="max-w-none font-medium">
                {record.resolution && renderSynthesis(record.resolution)}
              </article>
            </ScrollArea>

            {/* Platform Advice Disclaimer */}
            <div className="mt-16 p-8 rounded-[2rem] bg-amber-50/50 border-2 border-dashed border-amber-200/50">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
                  <Info className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-bold text-amber-800 leading-relaxed italic">
                  Critical Disclaimer: The perspective synthesized above is the result of advanced AI research and does not constitute a legally binding opinion or advocate-client consultation. This document is intended as a preliminary guide for understanding legal contexts within the Indian judicial framework. Always verify outcomes with a certified legal practitioner.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
