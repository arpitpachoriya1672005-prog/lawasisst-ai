import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LandingHero } from "@/modules/landing/components/LandingHero";
import { LandingFeatures } from "@/modules/landing/components/LandingFeatures";
import { LandingMechanics } from "@/modules/landing/components/LandingMechanics";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Scale } from "lucide-react";

/**
 * Entry point for the JusticeMind AI landing page.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingMechanics />

        {/* Closing Invitation */}
        <section className="py-24 px-6 bg-white overflow-hidden">
          <div className="container mx-auto">
            <div className="relative p-12 md:p-24 rounded-[3rem] bg-neutral-900 overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-[50%] h-full bg-amber-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 tracking-tighter leading-tight">
                  Justice Should Never Be <span className="text-amber-500">Inaccessible</span>
                </h2>
                <p className="text-lg md:text-xl text-neutral-400 mb-12 font-medium">
                  Break down the barriers of legal complexity today. JusticeMind AI is your first step towards professional legal clarity.
                </p>
                <Link href="/login">
                  <Button size="lg" className="h-16 px-12 text-xl bg-amber-600 hover:bg-amber-500 text-neutral-900 font-black rounded-2xl shadow-2xl shadow-amber-900/40 transition-all active:scale-95">
                    Start Your Inquiry
                    <ArrowRight className="ml-3 w-6 h-6" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-neutral-100 bg-neutral-50/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center">
                <Scale className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-xl font-display font-black tracking-tighter text-neutral-900">
                JusticeMind AI
              </span>
            </div>
            
            <p className="text-sm text-neutral-500 max-w-md text-center md:text-left font-medium">
              Legal Disclaimer: JusticeMind.AI is an experimental AI research tool. It does not provide binding legal advice and should not replace consultation with a qualified legal professional in the Republic of India.
            </p>

            <div className="text-xs font-bold text-neutral-400 tracking-widest uppercase">
              &copy; {new Date().getFullYear()} Justice Intelligence Systems
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
