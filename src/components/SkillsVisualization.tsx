import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

export interface CoreSkill {
  skill: string;
  proficiency: string;
}

interface SkillsVisualizationProps {
  skills: CoreSkill[];
}

export const SkillsVisualization = ({ skills }: SkillsVisualizationProps) => {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});


  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };



  // Function to get proficiency color
  const getProficiencyColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "beginner": return "bg-red-500";
      case "intermediate": return "bg-yellow-500";
      case "advanced": return "bg-blue-500";
      case "expert": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-[#0D1A2B] via-[#1F2D3D] to-[#3C4B57] border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
        <div className="p-3 grid grid-cols-1 gap-2">
          {skills.map((item, index) => {
            const proficiencyColor = getProficiencyColor(item.proficiency);

            return (
              <div
                key={index}
                className="p-3 bg-black/30 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-all duration-200"
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium text-white">{item.skill}</span>
                  <span className={`px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded-full ${proficiencyColor} text-white`}>
                    {item.proficiency}
                  </span>
                </div>

                {/* Skill bar visualization */}
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${proficiencyColor}`}
                    style={{
                      width: item.proficiency.toLowerCase().includes("beginner") || item.proficiency.toLowerCase().includes("begineer") ? "25%" :
                        item.proficiency.toLowerCase().includes("intermediate") ? "60%" :
                          item.proficiency.toLowerCase().includes("advance") ? "75%" : "100%"
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};