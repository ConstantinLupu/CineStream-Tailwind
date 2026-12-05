import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Film, ArrowLeft, Clapperboard } from "lucide-react";

export default function Page404() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[68vh] flex items-center justify-center px-4 py-10">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-[#E5E0D8] shadow-sm p-8 sm:p-12 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FDF2EF] text-[#C86D51] mx-auto">
          <Clapperboard className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#365B52]/10 text-[#365B52] text-xs font-bold uppercase tracking-widest">
            Scenă lipsă din montaj
          </span>
          <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-[#C86D51]">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F3A34]">
            Pagina pe care o cauți nu există
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[#6B726E] leading-relaxed max-w-md mx-auto">
          Se pare că adresa introdusă este greșită sau acest film a fost scos
          din program. Hai înapoi în catalog să descoperi o nouă producție!
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/acasa"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#365B52] hover:bg-[#2A4841] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <Film className="w-4 h-4" />
            <span>Înapoi la Căutare Filme</span>
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F7F5F0] hover:bg-[#EAE5DC] text-[#1F3A34] border border-[#E5E0D8] text-sm font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Pagina anterioară</span>
          </button>
        </div>
      </div>
    </div>
  );
}
