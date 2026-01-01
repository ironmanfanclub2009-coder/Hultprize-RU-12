
import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { Target, Globe, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const { content } = useContent();
  const faqList = content.faq || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-28 space-y-20 md:space-y-32 relative z-10">
      
      {/* Header Section */}
      <section className="text-center max-w-4xl mx-auto animate-slide-up">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-xl">
           <Sparkles size={16} className="text-pink-300" />
           <span className="text-[11px] font-black tracking-[0.3em] uppercase text-white">The Global Movement</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-black mb-10 text-white drop-shadow-2xl tracking-tight leading-[1.05]">
          Our Mission
        </h1>
        <p className="text-xl md:text-3xl text-white/90 leading-[1.8] mb-20 font-medium drop-shadow-lg">
          {content.about.mission}
        </p>

        {/* Vision & Program Cards - MOCKUP ALIGNMENT */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-14">
          {/* Vision Card */}
          <div className="animate-slide-up bg-white/10 backdrop-blur-3xl p-10 md:p-14 rounded-[3rem] text-left shadow-2xl border border-white/20 hover:bg-white/15 transition-all group" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center text-[#E4007C] shadow-2xl group-hover:scale-105 group-hover:rotate-3 transition-transform shrink-0">
                <Target className="w-10 h-10 md:w-12 md:h-12" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">Vision</h2>
            </div>
            <p className="text-white/80 leading-[1.8] text-lg md:text-xl font-medium">
              {content.about.vision}
            </p>
          </div>

          {/* Campus Program Card */}
          <div className="animate-slide-up bg-white/10 backdrop-blur-3xl p-10 md:p-14 rounded-[3rem] text-left shadow-2xl border border-white/20 hover:bg-white/15 transition-all group" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center text-[#7A1CAC] shadow-2xl group-hover:scale-105 group-hover:rotate-3 transition-transform shrink-0">
                <Globe className="w-10 h-10 md:w-12 md:h-12" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">RU Program</h2>
            </div>
            <p className="text-white/80 leading-[1.8] text-lg md:text-xl font-medium">
              {content.about.campusProgram}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section with healthy spacing */}
      <section className="max-w-5xl mx-auto bg-black/30 backdrop-blur-2xl rounded-[3rem] p-10 md:p-20 border border-white/10 shadow-2xl animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Got Questions?</h2>
            <div className="h-2 w-20 bg-[#E4007C] mx-auto rounded-full mt-6 shadow-pink-500/50"></div>
        </div>
        <div className="space-y-8">
          {faqList.map((faq: any, i: number) => (
            <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group">
              <h3 className="font-black text-xl md:text-2xl mb-4 text-pink-300 tracking-tight group-hover:text-white transition-colors">{faq.q}</h3>
              <p className="text-white/70 leading-[1.8] font-medium text-base md:text-lg">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
