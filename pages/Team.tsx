
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Users, Facebook, Linkedin, Mail, Phone } from 'lucide-react';

const Team: React.FC = () => {
  const { content } = useContent();
  const team = content.team || [];
  const committeeInfo = content.committee || { title: "Organizing Committee", year: "2025-2026" };

  const categoryOrder = [
    "Board of Director",
    "Deputy Project Head",
    "Chief",
    "Deputy Chief",
    "Executive"
  ];

  const getMembersBySegment = (segmentKey: string) => {
    return team
      .filter((m: any) => (m.category || "Executive") === segmentKey)
      .sort((a: any, b: any) => (parseInt(a.order || 99) - parseInt(b.order || 99)));
  };

  const getOtherMembers = () => {
    return team.filter((m: any) => !categoryOrder.includes(m.category || "Executive"));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 min-h-[80vh]">
      {/* Header */}
      <div className="text-center mb-16 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
           <Users size={16} className="text-white" />
           <span className="text-xs font-black tracking-widest uppercase text-white shadow-black drop-shadow-md">{committeeInfo.title}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 drop-shadow-md tracking-tight leading-none">
          Hult Prize {committeeInfo.year}
        </h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
          The dedicated individuals working behind the scenes to make the Hult Prize at University of Rajshahi a success.
        </p>
        <div className="h-16 w-px bg-gradient-to-b from-white/50 to-transparent mx-auto mt-12"></div>
      </div>

      {!team || team.length === 0 ? (
        <div className="text-center py-20 bg-white/5 backdrop-blur-lg rounded-[2rem] border border-white/10">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-white/50" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Coming Soon</h2>
          <p className="text-white/60">The organizing committee will be announced shortly.</p>
        </div>
      ) : (
        <div className="space-y-24">
          
          {categoryOrder.map((category) => {
            const members = getMembersBySegment(category);
            if (members.length === 0) return null;

            return (
              <div key={category} className="animate-fade-in">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-[0.2em] opacity-90 text-shadow-sm leading-tight max-w-lg mx-auto">
                        {category}
                    </h2>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8">
                  {members.map((member: any, idx: number) => (
                    <div 
                      key={idx} 
                      className="group relative w-full sm:w-[340px] bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/20 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/15 hover:shadow-2xl hover:border-white/40 flex flex-col items-center"
                    >
                      <div className="mb-6 relative">
                        <div className="w-40 h-40 rounded-full p-1.5 bg-gradient-to-br from-[#E4007C] to-[#7A1CAC] shadow-lg">
                          <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-gray-200">
                             {member.image ? (
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                             ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                   <Users size={40} className="text-gray-300" />
                                </div>
                             )}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl font-black text-white mb-3 drop-shadow-sm leading-tight">
                        {member.name}
                      </h3>

                      <div className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 group-hover:bg-[#E4007C] group-hover:border-[#E4007C] group-hover:text-white transition-all shadow-sm">
                        <span className="text-[10px] md:text-xs font-black text-white uppercase tracking-widest leading-none block">
                           {member.role}
                        </span>
                      </div>

                      <div className="flex justify-center gap-3 mt-auto">
                        {member.facebook && (
                          <a href={member.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white flex items-center justify-center text-white hover:text-[#1877F2] transition-all duration-300 shadow-inner hover:shadow-lg border border-white/5">
                             <Facebook size={18} />
                          </a>
                        )}
                        {member.linkedin && (
                          <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white flex items-center justify-center text-white hover:text-[#0A66C2] transition-all duration-300 shadow-inner hover:shadow-lg border border-white/5">
                             <Linkedin size={18} />
                          </a>
                        )}
                        {member.email && (
                          <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white flex items-center justify-center text-white hover:text-orange-500 transition-all duration-300 shadow-inner hover:shadow-lg border border-white/5">
                             <Mail size={18} />
                          </a>
                        )}
                        {member.phone && (
                          <a href={`tel:${member.phone}`} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white flex items-center justify-center text-white hover:text-green-500 transition-all duration-300 shadow-inner hover:shadow-lg border border-white/5">
                             <Phone size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Team;
