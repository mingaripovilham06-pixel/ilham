
import React from 'react';
import { SKILLS } from '../constants';

interface MarqueeSkillsProps {
  theme: 'light' | 'dark';
}

const MarqueeSkills: React.FC<MarqueeSkillsProps> = ({ theme }) => {
  return (
    <div className={`relative py-14 overflow-hidden select-none border-y transition-colors duration-500 ${
      theme === 'dark' 
      ? 'bg-white text-black border-black/10' 
      : 'bg-black text-white border-white/10'
    }`}>
      <div className="flex whitespace-nowrap animate-marquee">
        {Array(4).fill(0).map((_, groupIdx) => (
          <div key={groupIdx} className="flex gap-16 px-8">
            {SKILLS.map((skill, idx) => (
              <span key={idx} className="font-unbounded font-black text-4xl md:text-6xl uppercase tracking-tighter">
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MarqueeSkills;
