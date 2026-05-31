import { useState } from "react";
import SkillsOrbit from "@/components/SkillsOrbit";
import SkillsDetails from "@/components/SkillsDetails";

import { portfolioData } from "@/lib/portfolioData";
import { BottomSkillsCard } from "@/components/BottomSkillsCard";



// ---------------------------------------------------------------------
// ✅ Main Component
// ---------------------------------------------------------------------
export const Skills = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      className="
        relative
        h-full min-h-screen overflow-y-auto p-8
        bg-gradient-to-br from-[#0D1A2B] via-[#1F2D3D] to-[#3C4B57]
        text-[#E7ECF4]
        no-scrollbar
      "
    >

      {/* Orbit */}
      <div className="absolute inset-0 h-full z-0 pointer-events-auto">
        <SkillsOrbit onCenterClick={() => setShowDetails(true)} />
      </div>

      {/* Foreground */}
      <div className="relative z-10 w-full h-full pointer-events-none">

        {/* ------------------------------------------------------------------ */}
        {/* ✅ TOP LEFT CARD (improved visuals) */}
        {/* ------------------------------------------------------------------ */}
        {/* ------------------------------------------------------------------ */}
        {/* ✅ TOP LEFT CARD (Redesigned HUD Style) */}
        {/* ------------------------------------------------------------------ */}
        <div
          className="
            hidden md:block absolute top-6 left-6 w-72
            bg-[#0D1A2B]/80 backdrop-blur-xl
            border border-cyan-500/20
            rounded-2xl p-5
            shadow-[0_0_30px_rgba(8,145,178,0.1)]
            transition-all duration-300 hover:border-cyan-500/40
            group
          "
        >
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyan-500/20">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <h2 className="text-sm font-bold tracking-widest text-cyan-400 uppercase">
              System Layers
            </h2>
          </div>

          <div className="space-y-3">
            {portfolioData.skillsLables.map((item, i) => (
              <div
                key={i}
                className="
                  flex items-center gap-3
                  p-2.5 rounded-lg
                  hover:bg-cyan-500/5
                  transition-colors duration-200
                "
              >
                <div className={`w-1.5 h-8 rounded-full ${item.color} shadow-[0_0_8px_rgba(255,255,255,0.3)]`} />
                <div>
                  <div className="text-xs text-cyan-100/90 font-medium">{item.label}</div>
                  <div className="text-[10px] text-cyan-400/60 uppercase tracking-wide">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className="
    absolute top-1 right-1
    pointer-events-none
  "
        >
          <div
            className="
      pointer-events-auto
      px-5 py-2 rounded-xl
      bg-gradient-to-br from-[#0D1A2B] via-[#1F2D3D] to-[#3C4B57]  border border-white/10 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/40
      border border-white/20 
      shadow-lg shadow-black/40
      ring-1 ring-cyan-300/30
      text-sm font-medium tracking-wide
      text-cyan-200
      hover:bg-white/20 transition
    "
          >
            Software Engineer
            <span className="text-cyan-300"> • </span>
            5+ Years Experience
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ✅ BOTTOM RIGHT SKILLS CARD */}
        {/* ------------------------------------------------------------------ */}
        <BottomSkillsCard skills={portfolioData.coreSkills} />

      </div>

      {/* ------------------------------------------------------------------ */}
      {/* ✅ SKILLS DETAILS MODAL */}
      {/* ------------------------------------------------------------------ */}
      {showDetails && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-md pointer-events-auto">
          <div className="relative w-full max-w-5xl max-h-full overflow-y-auto bg-[#0D1A2B] border border-cyan-500/30 rounded-2xl shadow-[0_0_40px_rgba(8,145,178,0.2)] no-scrollbar">
            <button
              onClick={() => setShowDetails(false)}
              className="absolute top-4 right-4 z-10 p-2 text-cyan-400 hover:text-cyan-200 bg-[#1F2D3D] hover:bg-[#3C4B57] rounded-full transition-colors border border-cyan-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="p-6 md:p-10">
              <SkillsDetails />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Skills;