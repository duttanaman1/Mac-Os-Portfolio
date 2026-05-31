import { SkillsVisualization } from "@/components/SkillsVisualization";
import React from "react";


// ---------------------------------------------------------------------
// ✅ Bottom Expandable Skills Card
// ---------------------------------------------------------------------
export const BottomSkillsCard = ({ skills }: { skills: any }) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={`
      transition-all duration-300 ease-in-out
      fixed bottom-0 left-0 right-0 p-2 z-5
      md:absolute md:bottom-4 md:right-4 md:left-auto md:w-[450px]
      text-[#E7ECF4] pointer-events-auto select-none
    `}>

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
          w-full py-2 px-4 rounded-xl text-left font-medium tracking-wide
          bg-gradient-to-br from-[#0D1A2B] via-[#1F2D3D] to-[#3C4B57]
          border border-white/10 backdrop-blur-xl
          shadow-lg shadow-black/40
          hover:bg-white/20 transition 
          ring-1 ring-white/10
          flex justify-between items-center
        "
      >
        <span>{open ? "Hide Skills" : "View Core Skills"}</span>
        <span className={`transform transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {/* Expand Area */}
      <div
        className={`
          overflow-hidden transition-all duration-500 ease-out
          ${open ? "max-h-[75vh] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"}
        `}
      >
        <div
          className="
            rounded-2xl
            bg-[#0D1A2B]/95 backdrop-blur-2xl 
            border border-white/20 
            shadow-2xl shadow-black/40
            ring-1 ring-cyan-300/30
            flex flex-col
            max-h-[65vh]
          "
        >
          {/* Scrollable Content Area */}
          <div className="overflow-y-auto p-4 md:p-6 custom-scrollbar">
            <SkillsVisualization skills={skills} />
          </div>
        </div>
      </div>

    </div>
  );
};