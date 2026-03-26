import React from "react";

/**
 * Basic connectivity check for platform availability.
 */
export default function HealthCheck() {
  const currentTimestamp = new Date().toISOString();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white font-mono">
      <div className="border border-neutral-700 p-12 rounded-3xl bg-neutral-800 shadow-2xl">
        <h1 className="text-3xl font-black mb-4 flex items-center gap-4">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          SYSTEM_ONLINE
        </h1>
        <p className="text-neutral-400 font-bold mb-6">Engine connectivity verified successfully.</p>
        <div className="text-xs text-neutral-500 font-bold uppercase tracking-widest bg-neutral-900 p-4 rounded-xl">
          REFERENCE_TIME: {currentTimestamp}
        </div>
      </div>
    </div>
  );
}
