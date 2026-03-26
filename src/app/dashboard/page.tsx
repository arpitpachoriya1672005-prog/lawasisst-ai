"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InquirySummary } from "@/modules/matters/components/InquirySummary";
import { Plus, FileText, Loader2, Sparkles, Scale, Search } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface MatterRecord {
  id: string;
  subject: string;
  stage: "active" | "finalized";
  timestamp: string;
}

/**
 * Overview portal for all user-owned legal matters and inquiries.
 */
export default function MatterDashboard() {
  const { data: identity } = useSession();
  const navigation = useRouter();
  
  const [registry, setRegistry] = useState<MatterRecord[]>([]);
  const [isSyncing, setIsSyncing] = useState(true);
  const [isFormActive, setIsFormActive] = useState(false);
  const [newTopic, setNewTopic] = useState("");
  const [newOverview, setNewOverview] = useState("");
  const [isProvisioning, setIsProvisioning] = useState(false);

  useEffect(() => {
    fetchMatterRegistry();
  }, []);

  const fetchMatterRegistry = async () => {
    try {
      const resp = await fetch("/api/inquiries");
      const payload = await resp.json();
      if (payload.success) {
        setRegistry(payload.records);
      }
    } catch (err) {
      console.error("Registry synchronization failure:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  const initiateNewInquiry = async () => {
    if (!newTopic.trim() || !newOverview.trim()) return;

    setIsProvisioning(true);
    try {
      const resp = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: newTopic.trim(),
          overview: newOverview.trim(),
        }),
      });

      const payload = await resp.json();
      if (payload.success) {
        navigation.push(`/dashboard/matters/${payload.referenceId}`);
      }
    } catch (err) {
      console.error("Inquiry initialization failure:", err);
    } finally {
      setIsProvisioning(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50/50">
      <SiteHeader />
      
      <main className="container mx-auto max-w-5xl px-6 pt-32 pb-24">
        {/* Welcome Block */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-black text-neutral-900 tracking-tighter mb-4">
            Hello, {identity?.user?.name?.split(" ")[0] || "Citizen"}
          </h1>
          <p className="text-lg font-medium text-neutral-500 max-w-2xl leading-relaxed">
            Manage your legal inquiries and consult with our analysis engine. Active matters are analyzed in real-time.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Action Column */}
          <div className="lg:col-span-1 space-y-8">
            <div className="sticky top-28 space-y-8 transition-all">
              {!isFormActive ? (
                <Button
                  onClick={() => setIsFormActive(true)}
                  className="w-full h-20 bg-neutral-900 hover:bg-neutral-800 text-white rounded-[1.75rem] shadow-2xl shadow-neutral-200 text-xl font-black group transition-all"
                >
                  <Plus className="w-8 h-8 mr-3 text-amber-500 group-hover:rotate-90 transition-transform" />
                  New Inquiry
                </Button>
              ) : (
                <Card className="border-2 border-amber-500/20 bg-white shadow-2xl shadow-amber-900/5 rounded-[2.5rem] overflow-hidden animate-in slide-in-from-top-4 duration-500">
                  <CardHeader className="bg-neutral-50/50 border-b border-neutral-100 p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center shadow-lg">
                        <Scale className="w-6 h-6 text-amber-500" />
                      </div>
                      <CardTitle className="text-2xl font-black tracking-tight">Initiate Context</CardTitle>
                    </div>
                    <CardDescription className="font-medium text-neutral-500">
                      Provide a focal subject and a detailed overview for the engine to prioritize.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Subject Matter</label>
                      <Input
                        placeholder="e.g., Residential Property Dispute"
                        value={newTopic}
                        onChange={(e) => setNewTopic(e.target.value)}
                        className="h-14 rounded-2xl border-neutral-100 bg-neutral-50/50 focus-visible:ring-amber-500/20 focus-visible:border-amber-500/50 font-semibold"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Context Overview</label>
                      <Textarea
                        placeholder="Detailed background regarding the inquiry..."
                        value={newOverview}
                        onChange={(e) => setNewOverview(e.target.value)}
                        rows={6}
                        className="rounded-2xl border-neutral-100 bg-neutral-50/50 focus-visible:ring-amber-500/20 focus-visible:border-amber-500/50 font-semibold resize-none"
                      />
                    </div>
                    <div className="flex flex-col gap-3 pt-4">
                      <Button
                        onClick={initiateNewInquiry}
                        disabled={!newTopic.trim() || !newOverview.trim() || isProvisioning}
                        className="h-14 bg-amber-600 hover:bg-amber-500 text-neutral-900 font-extrabold rounded-2xl shadow-xl shadow-amber-900/10 active:scale-95 transition-all"
                      >
                        {isProvisioning ? (
                          <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                          "Commence Analysis"
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setIsFormActive(false);
                          setNewTopic("");
                          setNewOverview("");
                        }}
                        className="h-14 font-bold text-neutral-400 hover:text-neutral-900 transition-colors"
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Stats/Info Widget */}
              <div className="p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100">
                <h4 className="font-black text-indigo-900 mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Engine Capacity
                </h4>
                <p className="text-sm font-medium text-indigo-700/80 leading-relaxed">
                  The active intelligence engine is currently operating at peak efficiency, leveraging indexed jurisprudence across all states.
                </p>
              </div>
            </div>
          </div>

          {/* Registry Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h2 className="text-2xl font-black text-neutral-900 flex items-center gap-3">
                <FileText className="w-7 h-7 text-neutral-400" />
                Inquiry Registry
              </h2>
              <div className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-100 rounded-xl shadow-sm">
                <Search className="w-4 h-4 text-neutral-300" />
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Filtering active</span>
              </div>
            </div>

            {isSyncing ? (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-28 rounded-3xl bg-neutral-100 animate-pulse border border-neutral-200/50"
                  />
                ))}
              </div>
            ) : registry.length === 0 ? (
              <Card className="border-dashed border-4 border-neutral-100 bg-transparent shadow-none rounded-[3rem]">
                <CardContent className="py-24 text-center">
                  <div className="w-24 h-24 rounded-[2rem] bg-neutral-100/50 flex items-center justify-center mx-auto mb-8 transition-transform hover:scale-110">
                    <FileText className="w-10 h-10 text-neutral-300" />
                  </div>
                  <h3 className="text-xl font-black text-neutral-400 mb-3 uppercase tracking-tighter">No Records Detected</h3>
                  <p className="text-neutral-400 font-medium max-w-xs mx-auto">
                    Initiate a legal inquiry using the portal to begin your first analysis.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {registry.map((record) => (
                  <InquirySummary
                    key={record.id}
                    id={record.id}
                    subject={record.subject}
                    stage={record.stage}
                    timestamp={record.timestamp}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
