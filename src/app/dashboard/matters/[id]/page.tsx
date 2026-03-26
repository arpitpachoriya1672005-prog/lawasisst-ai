"use client";

import React, { useState, useEffect, useRef, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DialogueEntry } from "@/modules/chat/components/DialogueEntry";
import { ArrowLeft, Send, Loader2, Sparkles, Plus, Scale } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface Entry {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

interface MatterRecord {
  id: string;
  subject: string;
  stage: "active" | "finalized";
  resolution?: string;
}

/**
 * Focus view for an individual legal matter, including interaction and intelligence engine feedback.
 */
export default function MatterConcourse({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: matterId } = use(params);
  const navigation = useRouter();
  const [record, setRecord] = useState<MatterRecord | null>(null);
  const [history, setHistory] = useState<Entry[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isInitializing, setIsInitializing] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [isSynthesisReady, setIsSynthesisReady] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    fetchMatterDetails();
  }, [matterId]);

  useEffect(() => {
    scrollToBottom();
  }, [history, isBotThinking]);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fetchMatterDetails = async () => {
    try {
      const resp = await fetch(`/api/inquiries/${matterId}`);
      const payload = await resp.json();
      if (payload.success) {
        setRecord(payload.matter);
        setHistory(payload.history);
        if (payload.matter.stage === "finalized") {
          navigation.push(`/dashboard/matters/${matterId}/resolution`);
        }
      } else {
        navigation.push("/dashboard");
      }
    } catch (err) {
      console.error("Inquiry fetch failure:", err);
      navigation.push("/dashboard");
    } finally {
      setIsInitializing(false);
    }
  };

  const triggerIntelligenceEngine = async (logs: Entry[]) => {
    setIsBotThinking(true);
    try {
      const resp = await fetch("/api/intelligence/followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matterId,
          history: logs.map((l) => ({ sender: l.sender, text: l.text })),
        }),
      });

      const payload = await resp.json();
      if (payload.success) {
        setHistory((prev) => [...prev, payload.response]);
        if (payload.advancementPossible) {
          setIsSynthesisReady(true);
        }
      }
    } catch (err) {
      console.error("Intelligence failure:", err);
    } finally {
      setIsBotThinking(false);
    }
  };

  const transmitDialogue = async () => {
    if (!currentInput.trim() || isSending) return;

    const bodyText = currentInput.trim();
    setCurrentInput("");
    setIsSending(true);

    if (inputRef.current) inputRef.current.style.height = "auto";

    try {
      const resp = await fetch(`/api/inquiries/${matterId}/entries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: bodyText }),
      });

      const payload = await resp.json();
      if (payload.success) {
        const updatedHistory = [...history, payload.entry];
        setHistory(updatedHistory);
        setTimeout(() => triggerIntelligenceEngine(updatedHistory), 400);
      }
    } catch (err) {
      console.error("Transmission failure:", err);
    } finally {
      setIsSending(false);
    }
  };

  const synthesizeFinalPerspective = async () => {
    setIsSynthesizing(true);
    try {
      const resp = await fetch("/api/intelligence/synthesis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: matterId,
          logs: history.map((h) => ({ sender: h.sender, text: h.text })),
        }),
      });

      const payload = await resp.json();
      if (payload.success) {
        navigation.push(`/dashboard/matters/${matterId}/resolution`);
      }
    } catch (err) {
      console.error("Synthesis failure:", err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  if (isInitializing) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-neutral-50 font-sans">
        <div className="w-14 h-14 border-2 border-neutral-900 border-t-amber-500 rounded-full animate-spin mb-4" />
        <p className="text-sm font-black text-neutral-400 uppercase tracking-widest">Restoring Context</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-neutral-50/50">
      <SiteHeader />
      
      <div className="mt-20 flex-1 flex flex-col overflow-hidden">
        {/* Dynamic Context Header */}
        <header className="border-b border-neutral-100 bg-white shadow-sm z-30">
          <div className="container mx-auto px-6 py-4 flex items-center gap-6 max-w-5xl">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-neutral-50 hover:bg-neutral-100 border border-neutral-100 group transition-all">
                <ArrowLeft className="w-5 h-5 text-neutral-600 group-hover:-translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-display font-black text-neutral-900 truncate tracking-tight">{record?.subject}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Agentic Analysis Active</span>
              </div>
            </div>

            {isSynthesisReady && (
              <Button
                onClick={synthesizeFinalPerspective}
                disabled={isSynthesizing}
                className="bg-amber-600 hover:bg-amber-500 text-neutral-900 font-black h-12 px-6 rounded-2xl shadow-xl shadow-amber-900/10 active:scale-95 transition-all"
              >
                {isSynthesizing ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Finalize Synthesis
                  </>
                )}
              </Button>
            )}
          </div>
        </header>

        {/* Dialogue Viewport */}
        <ScrollArea className="flex-1 px-6">
          <div className="container mx-auto max-w-5xl py-12 space-y-10">
            {history.map((item) => (
              <DialogueEntry
                key={item.id}
                sender={item.sender}
                body={item.text}
              />
            ))}
            {isBotThinking && <DialogueEntry sender="assistant" body="" isProcessing />}
            <div ref={scrollContainerRef} className="h-10" />
          </div>
        </ScrollArea>

        {/* Transmission Controller */}
        <footer className="bg-white border-t border-neutral-100 pt-6 pb-10 px-6 z-30">
          <div className="container mx-auto max-w-5xl">
            <div className={composeStyles(
              "relative flex items-end gap-3 p-3 bg-neutral-50 rounded-[2rem] border-2 border-neutral-100 shadow-inner group transition-all",
              "focus-within:border-amber-500/30 focus-within:bg-white focus-within:ring-4 focus-within:ring-amber-500/5"
            )}>
              <Textarea
                ref={inputRef}
                placeholder={isBotThinking ? "Engine is processing..." : "Relay your context here..."}
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    transmitDialogue();
                  }
                }}
                rows={1}
                className="min-h-[50px] max-h-40 w-full resize-none border-0 bg-transparent focus-visible:ring-0 px-4 py-4 text-base font-medium placeholder:text-neutral-400"
                disabled={isSending || isBotThinking || isSynthesisReady}
              />
              <Button
                onClick={transmitDialogue}
                disabled={!currentInput.trim() || isSending || isBotThinking || isSynthesisReady}
                className={composeStyles(
                  "h-14 w-14 shrink-0 rounded-[1.25rem] transition-all duration-300",
                  !currentInput.trim() || isSending || isBotThinking || isSynthesisReady
                    ? "bg-neutral-200 text-neutral-400"
                    : "bg-neutral-900 text-white shadow-xl shadow-neutral-300 hover:bg-amber-600 hover:shadow-amber-900/20 active:scale-90"
                )}
              >
                {isSending ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <Send className="w-6 h-6" />
                )}
              </Button>
            </div>
            
            {isSynthesisReady && (
              <div className="mt-6 p-5 rounded-3xl bg-neutral-900 border border-neutral-800 animate-in slide-in-from-bottom-4 duration-500">
                <p className="text-sm font-bold text-amber-500 flex items-center justify-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  Synthesis parameters satisfied. Recommend immediate finalization of the legal perspective.
                </p>
              </div>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
