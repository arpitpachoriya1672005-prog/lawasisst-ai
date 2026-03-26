import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * Hero section for the JusticeMind landing page.
 */
export const LandingHero = () => {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 px-6 overflow-hidden bg-neutral-50/50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.05),transparent_50%)]" />
      
      <div className="container mx-auto relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-sm font-semibold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="w-4 h-4" />
          Intellectual Legal Engine
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-neutral-900 mb-8 max-w-4xl mx-auto leading-[1.1]">
          Democratizing <span className="text-amber-600">Legal Justice</span> with Advanced AI
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Bridge the gap between complex law and clear understanding. JusticeMind AI provides grounded guidance on Indian statutes with precision and speed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link href="/login">
            <Button size="lg" className="h-14 px-10 text-lg bg-neutral-900 text-white hover:bg-neutral-800 transition-all rounded-xl shadow-xl shadow-neutral-200">
              Begin Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="#mechanics">
            <Button variant="ghost" size="lg" className="h-14 px-8 text-lg font-semibold text-neutral-600 hover:text-neutral-900 transition-all">
              Technical Overview
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
