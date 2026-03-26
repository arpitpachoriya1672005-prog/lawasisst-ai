"use client";

import React from "react";
import { composeStyles } from "@/core/utils/styling.utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface DialogueEntryProps {
  sender: "user" | "assistant";
  body: string;
  isProcessing?: boolean;
}

/**
 * Visual representation of an individual exchange in a dialogue.
 */
export const DialogueEntry = ({
  sender,
  body,
  isProcessing,
}: DialogueEntryProps) => {
  const isAgent = sender === "assistant";

  return (
    <div
      className={composeStyles(
        "flex w-full gap-4 max-w-4xl mx-auto py-3 animate-in fade-in slide-in-from-bottom-2 duration-500",
        isAgent ? "flex-row" : "flex-row-reverse"
      )}
    >
      <div className="shrink-0 mt-1">
        <Avatar className="h-10 w-10 border-2 border-neutral-100 shadow-sm">
          <AvatarFallback className={composeStyles(
            "text-white",
            isAgent ? "bg-neutral-900" : "bg-amber-600"
          )}>
            {isAgent ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
          </AvatarFallback>
        </Avatar>
      </div>

      <div
        className={composeStyles(
          "relative px-6 py-4 rounded-[2rem] max-w-[85%] shadow-xl shadow-neutral-100/50",
          isAgent
            ? "bg-white border border-neutral-100 text-neutral-800 rounded-tl-sm"
            : "bg-neutral-900 text-white rounded-tr-sm"
        )}
      >
        {isAgent && (
          <header className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black tracking-widest uppercase text-amber-600">
              Intelligence Engine
            </span>
          </header>
        )}

        {isProcessing ? (
          <div className="space-y-3 py-1">
            <Skeleton className="h-3 w-[280px] bg-neutral-100" />
            <Skeleton className="h-3 w-[200px] bg-neutral-100" />
            <Skeleton className="h-3 w-[240px] bg-neutral-100" />
          </div>
        ) : (
          <div className={composeStyles("text-sm leading-relaxed font-medium whitespace-pre-wrap", isAgent ? "text-neutral-700" : "text-neutral-100")}>
            {body}
          </div>
        )}
      </div>
    </div>
  );
};
