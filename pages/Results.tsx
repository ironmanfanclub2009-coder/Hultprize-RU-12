
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Trophy, Award, Camera } from 'lucide-react';

const Results: React.FC = () => {
  const { content } = useContent();
  const results = content.results || [];
  const photographyWinners = content.photographyWinners || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-[80vh] space-y-24">
      
      {/* HEADER SECTION - REPLICATING SCREENSHOT EXACTLY */}
      <div className="text-center mb-24 animate-slide-up">
        <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full mb-10 shadow-sm mx-auto">
           <Trophy size={20} className="text-yellow-400 fill-yellow-400/20" />
           <span className="text-[11px] font-black tracking-[0.25em] uppercase text-white">Competition Hall of Fame</span>
        </div>
        
        <h1 className="text-7xl md:text-[10rem] font-black text-white mb-8 tracking-tighter leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.1)] opacity-95">
          The Winners
        </h1>
        
        <p className="text-xl md:text-3xl text-white/90 max-w-2xl mx-auto leading-relaxed font-bold mb-10">
          Celebrating the visionaries who took the first step toward changing the world.
        </p>
        
        {/* Yellow Signature Highlight Bar */}
        <div className="h-[7px] w-36 bg-yellow-400 mx-auto rounded-full shadow-[0_4px_20px_rgba(250,204,21,0.4)]"></div>
      </div>

      {/* Competition Stages */}
      {results.length === 0 ? (
        <div className="text-center py-24 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 max-w-3xl mx-auto">
          <Trophy className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-white mb-4 uppercase">Awaiting Results</h2>
        </div>
      ) : (
        <div className="space-y-32">
          {results.map((stage: any, stageIdx: number) => (
            <div key={stageIdx} className="animate-fade-in">
               <div className="flex items-center gap-6 mb-16">
                  <div className="h-[2px] flex-grow bg-white/20"></div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight px-12 py-5 border border-white/20 rounded-2xl bg-white/10 backdrop-blur-xl">
                    {stage.stageTitle}
                  </h2>
                  <div className="h-[2px] flex-grow bg-white/20"></div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {stage.winners && stage.winners.map((team: any, teamIdx: number) => (
                    <div 
                      key={teamIdx} 
                      className="bg-white/10 backdrop-blur-3xl border border-white/30 rounded-[3.5rem] p-12 text-center shadow-2xl hover:-translate-y-3 transition-all group relative overflow-hidden"
                    >
                      <div className={`absolute top-0 left-0 w-full h-3 ${
                        team.rank.toLowerCase().includes('champion') ? 'bg-yellow-400' : 'bg-[#E4007C]'
                      }`}></div>
                      
                      {team.teamImage ? (
                        <div className="w-48 h-48 mx-auto mb-10 rounded-[3rem] p-2 bg-white/20 shadow-2xl overflow-hidden">
                            <img src={team.teamImage} alt={team.teamName} className="w-full h-full object-cover rounded-[2.5rem]" />
                        </div>
                      ) : (
                        <div className="w-36 h-36 mx-auto mb-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                           <Trophy className="w-12 h-12 text-white/20" />
                        </div>
                      )}
                      
                      <div className="inline-block px-8 py-2.5 rounded-full bg-white text-gray-900 text-xs font-black uppercase tracking-widest mb-8 shadow-2xl">
                         {team.rank}
                      </div>

                      <h3 className="text-3xl font-black text-white tracking-tight">{team.teamName}</h3>
                    </div>
                  ))}
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Photography Spotlight */}
      {photographyWinners.length > 0 && (
        <section className="animate-fade-in pt-24">
            <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-6 py-2 bg-pink-500/20 border border-pink-500/30 rounded-full mb-8 shadow-sm">
                    <Camera size={20} className="text-pink-400" />
                    <span className="text-xs font-black tracking-widest uppercase text-white">Visual Art Hall of Fame</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Photography Showcase</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {photographyWinners.map((winner: any, idx: number) => (
                    <div key={idx} className="bg-white/5 border border-white/20 rounded-[4rem] overflow-hidden group hover:bg-white/10 transition-all shadow-2xl">
                        <div className="h-[500px] overflow-hidden relative">
                            <img src={winner.photoUrl} alt={winner.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 left-10">
                                <span className="bg-[#E4007C] text-white px-6 py-2 rounded-xl text-xs font-black uppercase shadow-2xl">{winner.award}</span>
                            </div>
                        </div>
                        <div className="p-12 flex items-center justify-between bg-black/30 backdrop-blur-xl text-white">
                            <div>
                                <h4 className="text-3xl font-black tracking-tight">{winner.name}</h4>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2">Official Selection</p>
                            </div>
                            <Camera size={32} className="opacity-40" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
      )}
    </div>
  );
};

export default Results;
