"use client";

import React, { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale } from "lucide-react";

/**
 * Platform entry point for identity verification.
 */
export default function IdentityPortal() {
  const { data: identity, status } = useSession();
  const navigation = useRouter();

  useEffect(() => {
    if (identity) {
      navigation.push("/dashboard");
    }
  }, [identity, navigation]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-bold text-neutral-400 tracking-widest uppercase">Initializing Portal</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-neutral-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-neutral-900 -skew-y-6 -translate-y-48" />
      
      <Card className="w-full max-w-lg border-neutral-100 bg-white/95 backdrop-blur-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] relative z-10 rounded-[2.5rem] overflow-hidden">
        <CardHeader className="text-center pt-16 pb-10 px-10">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-neutral-900 flex items-center justify-center mb-8 shadow-2xl shadow-neutral-300 transition-all hover:rotate-6">
            <Scale className="w-10 h-10 text-amber-500" />
          </div>
          <CardTitle className="text-3xl font-display font-black text-neutral-900 tracking-tighter">
            Citizen Access Portal
          </CardTitle>
          <CardDescription className="text-base font-medium text-neutral-500 mt-4 leading-relaxed">
            Verify your identity to access professional legal intelligence modules and manage your inquiries.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="px-10 pb-16 space-y-10">
          <Button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full h-16 text-lg font-bold bg-white hover:bg-neutral-50 text-neutral-900 border-2 border-neutral-100 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-4 group active:scale-[0.98]"
          >
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </Button>

          <footer className="text-center">
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest leading-loose">
              SECURE ACCESS &bull; END-TO-END ENCRYPTED &bull; COMPLIANT
            </p>
          </footer>
        </CardContent>
      </Card>

      <div className="mt-12 text-sm font-semibold text-neutral-400 animate-pulse">
        Powered by JusticeMind.AI Inference Engine
      </div>
    </div>
  );
}
