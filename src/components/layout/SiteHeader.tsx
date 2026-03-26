"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Scale, LogOut, Grid } from "lucide-react";

/**
 * Main application navigation bar.
 */
export const SiteHeader = () => {
  const { data: identity, status } = useSession();

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] border-b border-neutral-100 bg-white/70 backdrop-blur-2xl">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center transition-all group-hover:bg-amber-600 shadow-xl shadow-neutral-200">
            <Scale className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-display font-black tracking-tighter text-neutral-900 group-hover:text-amber-600 transition-colors">
            JusticeMind<span className="text-amber-600 group-hover:text-neutral-900">.AI</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          {status === "loading" ? (
            <div className="w-10 h-10 rounded-full bg-neutral-100 animate-pulse" />
          ) : identity ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-12 w-12 rounded-full p-0 border border-neutral-100 ring-4 ring-neutral-50/50">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={identity.user?.image || ""} alt={identity.user?.name || "Member"} />
                    <AvatarFallback className="bg-amber-600 text-white font-bold">
                      {identity.user?.name?.charAt(0) || "M"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 p-2 rounded-2xl shadow-2xl border-neutral-100" align="end">
                <div className="flex flex-col p-3 mb-2 bg-neutral-50 rounded-xl">
                  <span className="font-bold text-neutral-900 truncate">{identity.user?.name}</span>
                  <span className="text-xs text-neutral-500 truncate">{identity.user?.email}</span>
                </div>
                <DropdownMenuSeparator className="bg-neutral-100" />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="flex items-center gap-3 p-3 cursor-pointer rounded-lg hover:bg-neutral-100 transition-colors">
                    <Grid className="w-4 h-4 text-neutral-500" />
                    <span className="font-semibold text-sm">Case Management</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-neutral-100" />
                <DropdownMenuItem
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-3 p-3 cursor-pointer rounded-lg text-red-600 hover:bg-red-50 focus:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="font-bold text-sm">Terminate Session</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button className="h-11 px-6 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold shadow-lg shadow-neutral-200 transition-all">
                Access Platform
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};
