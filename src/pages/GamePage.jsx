import React, { useState } from "react";
import { Gamepad2, RotateCcw, ExternalLink, Sparkles } from "lucide-react";

export default function GamePage() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="space-y-6">
      {/* Antet în aceeași paletă cromatică CineStream */}
      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C86D51]/15 text-[#C86D51] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Etapa 4 • Zona Interactivă
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F3A34] flex items-center gap-2.5">
            <Gamepad2 className="w-7 h-7 text-[#365B52] flex-shrink-0" />
            <span>CineStream Games</span>
          </h1>
          <p className="text-sm text-[#4A524E]">
            Secțiune interactivă integrată în aplicație, adaptată pentru
            telefon, tabletă și desktop.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setReloadKey((prev) => prev + 1)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F7F5F0] hover:bg-[#EAE5DC] text-[#1F3A34] border border-[#E5E0D8] text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#365B52]" />
            <span>Reîncarcă jocul</span>
          </button>

          <a
            href="/games/index.joc.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Ecran complet</span>
          </a>
        </div>
      </div>

      {/* Containerul jocului în armonie cu fundalul #F7F5F0 */}
      <div className="bg-white rounded-3xl border border-[#E5E0D8] p-2 sm:p-3 shadow-sm overflow-hidden">
        <iframe
          key={reloadKey}
          src="/games/index.joc.html"
          title="CineStream Games"
          className="w-full h-[74vh] sm:h-[78vh] lg:h-[82vh] min-h-[500px] rounded-2xl border-0 bg-[#F7F5F0]"
        />
      </div>
    </div>
  );
}
