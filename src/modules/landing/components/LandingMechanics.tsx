/**
 * Workflow and mechanics explanation for the JusticeMind landing page.
 */
export const LandingMechanics = () => {
  const processSteps = [
    {
      index: "01",
      name: "Identity Verification",
      summary: "Securely link your Google Identity for private access to your legal matters.",
    },
    {
      index: "02",
      name: "Context Inquiry",
      summary: "Briefly describe your situation to initiate the intelligent analysis flow.",
    },
    {
      index: "03",
      name: "Dialogue Flow",
      summary: "The AI agent asks specific questions to refine the legal perspective on your inquiry.",
    },
    {
      index: "04",
      name: "Result Synthesis",
      summary: "Receive a professional draft with relevant sections of the law for your case.",
    },
  ];

  return (
    <section id="mechanics" className="py-24 px-6 bg-neutral-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px]" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6 tracking-tight">
            How The Engine <span className="text-amber-500">Operates</span>
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto font-medium">
            A seamless, four-stage flow to transform complexities into actionable legal clarity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {processSteps.map((step, idx) => (
            <div key={step.index} className="relative group">
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[75%] w-full h-[1px] bg-gradient-to-r from-neutral-700 to-transparent" />
              )}
              <div className="w-20 h-20 rounded-3xl bg-neutral-800 border-2 border-neutral-700 mx-auto flex items-center justify-center font-display text-2xl font-black text-amber-500 mb-8 transition-transform group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-400">
                {step.index}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-500 transition-colors">{step.name}</h3>
              <p className="text-neutral-500 font-medium leading-relaxed group-hover:text-neutral-400 transition-colors">
                {step.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
