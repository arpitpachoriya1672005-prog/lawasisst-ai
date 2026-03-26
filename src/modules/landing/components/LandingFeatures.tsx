import { MessageSquare, Scale, FileText, Shield } from "lucide-react";

const capabilities = [
  {
    icon: MessageSquare,
    label: "Dynamic Consultation",
    content: "Our AI asks tailored follow-up questions to understand your unique legal context, not just generic queries.",
  },
  {
    icon: Scale,
    label: "Indian Legal Knowledge",
    content: "Deep indexing across Indian IPC, CrPC, and various civil/property acts for grounded advice.",
  },
  {
    icon: FileText,
    label: "Professional Synthesis",
    content: "Generate and export comprehensive analysis in professional formats for individual or legal review.",
  },
  {
    icon: Shield,
    label: "Confidentiality First",
    content: "Every consultation is end-to-end protected. Your inquiries are strictly private and accessible only to you.",
  },
];

/**
 * Key capabilities section for the landing page.
 */
export const LandingFeatures = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-neutral-900 mb-4">
            Powerful JusticeMind <span className="text-amber-600">Modules</span>
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto font-medium">
            Advanced features designed to streamline complex legal research and case management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {capabilities.map((item) => (
            <div key={item.label} className="group p-8 rounded-3xl bg-neutral-50/50 border border-neutral-100 hover:border-amber-500/20 hover:bg-amber-50/50 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-amber-100 group-hover:border-amber-200 transition-all">
                <item.icon className="w-6 h-6 text-neutral-700 group-hover:text-amber-800" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-neutral-900">{item.label}</h3>
              <p className="text-neutral-600 leading-relaxed text-sm">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
