"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, Calendar, CheckCircle, ArrowRight } from "lucide-react";
import { composeStyles } from "@/core/utils/styling.utils";

interface InquirySummaryProps {
  id: string;
  subject: string;
  stage: "active" | "finalized";
  timestamp: string;
}

/**
 * Condensed summary card for a legal inquiry record.
 */
export const InquirySummary = ({
  id,
  subject,
  stage,
  timestamp,
}: InquirySummaryProps) => {
  const isFinalized = stage === "finalized";
  const dateStr = new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const destination = isFinalized 
    ? `/dashboard/matters/${id}/resolution` 
    : `/dashboard/matters/${id}`;

  return (
    <Link href={destination}>
      <Card className="group relative border-neutral-100 bg-white hover:border-amber-500/30 hover:shadow-2xl hover:shadow-neutral-200/50 transition-all duration-500 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-stretch">
            {/* Status sidebar */}
            <div className={composeStyles(
              "w-2 transition-colors duration-500",
              isFinalized ? "bg-neutral-900" : "bg-amber-500"
            )} />
            
            <div className="flex-1 p-6 flex items-center justify-between gap-6">
              <div className="flex items-center gap-5 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-neutral-50 flex items-center justify-center shrink-0 group-hover:bg-amber-100/50 transition-colors">
                  <Scale className={composeStyles("w-6 h-6", isFinalized ? "text-neutral-400" : "text-amber-600")} />
                </div>
                
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-lg font-bold text-neutral-900 truncate group-hover:text-amber-600 transition-colors leading-none tracking-tight">
                    {subject}
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-bold text-neutral-400 uppercase tracking-widest">
                    <Calendar className="w-3.5 h-3.5" />
                    {dateStr}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <Badge className={composeStyles(
                  "px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-tighter border-0",
                  isFinalized 
                    ? "bg-neutral-900 text-white" 
                    : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                )}>
                  {isFinalized ? (
                    <span className="flex items-center gap-1.5">
                      <CheckCircle className="w-3 h-3" />
                      Resolution Ready
                    </span>
                  ) : (
                    "In Analysis"
                  )}
                </Badge>
                
                <div className="h-10 w-10 rounded-full border border-neutral-100 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4 text-neutral-400" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
