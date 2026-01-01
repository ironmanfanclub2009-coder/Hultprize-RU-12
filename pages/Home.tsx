
import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, ArrowRight, Rocket, Globe, Star } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';

const SectionDivider = () => (
  <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
  </div>
);

const IconMap: Record<string, any> = {
  Lightbulb: <Lightbulb className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
  Rocket: <Rocket className="w-8 h-8" />
};

const Home: React.FC = () => {
  const { content } = useContent();
  const sponsors = content.sponsors || [];
  const features = content.homeFeatures || [];

  return (
    <div className="relative">
      
      {/* Hero Content - Reduced Padding to Close Gap */}
      <div className="relative z-10 pt-6 md:pt-16 pb-6 md:pb-12 px-4 text-center max-w-[1440px] mx-auto">
          <div className="inline-flex items-center gap-2 p-1 px-3 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 mb-4 shadow-xl animate-slide-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-[7px] font-black tracking-[0.3em] text-white uppercase">{content.hero?.badge}</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 text-white drop-shadow-2xl leading-tight animate-slide-up px-2" style={{ animationDelay: '0.1s' }}>
            {content.hero?.title}
          </h1>
          
          <p className="text-sm md:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto font-bold leading-relaxed drop-shadow-lg mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {content.hero?.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="group w-full sm:w-auto px-6 md:px-8 py-3.5 rounded-2xl bg-white text-[#E4007C] font-black text-sm md:text-base shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
              Register Your Team <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="w-full sm:w-auto px-6 md:px-8 py-3.5 rounded-2xl bg-white/10 backdrop-blur-xl text-white border border-white/30 font-bold text-sm md:text-base hover:bg-white/20 transition-all flex items-center justify-center">
              Learn More
            </Link>
          </div>
      </div>

      <SectionDivider />

      {/* Feature Cards - Heading and Icons in a same line (mobile specific) */}
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-12 relative z-10">
        <div className="text-center mb-10 animate-slide-up">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter uppercase leading-none">Impact Areas</h2>
          <div className="h-1 w-12 bg-white/30 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item: any, idx: number) => (
            <div key={idx} className="animate-slide-up bg-white/10 backdrop-blur-3xl border border-white/20 p-6 md:p-8 rounded-[2.5rem] shadow-xl hover:-translate-y-1 transition-all group" style={{ animationDelay: `${0.1 + idx * 0.1}s` }}>
              
              {/* Feature Header - Icon and Heading in the same line */}
              <div className="flex flex-row items-center gap-4 mb-4">
                <div className={`w-12 h-12 md:w-14 md:h-14 ${item.bg || 'bg-[#E4007C]'} text-white rounded-2xl flex items-center justify-center shadow-xl transition-transform group-hover:scale-110 shrink-0`}>
                  {IconMap[item.icon] || <Star size={20} />}
                </div>
                <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tighter leading-none">{item.title}</h3>
              </div>

              <p className="text-white/80 font-medium leading-relaxed text-[13px] md:text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsors - REFINED BASED ON SCREENSHOT */}
      {sponsors.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
           <div className="text-center mb-16 animate-slide-up">
              <h2 className="text-[12px] md:text-[14px] font-black text-white/60 tracking-[0.5em] uppercase">Partners & Sponsors</h2>
           </div>
           <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
              {sponsors.map((sponsor: any, idx: number) => (
                <div key={idx} className="bg-white/15 backdrop-blur-3xl px-8 py-6 md:px-12 md:py-8 rounded-[2rem] border border-white/20 shadow-2xl hover:bg-white/25 transition-all animate-slide-up flex items-center justify-center min-h-[100px] md:min-h-[160px] min-w-[140px]" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <img src={sponsor.logo} alt={sponsor.name} className="h-10 md:h-16 w-auto object-contain transition-all hover:scale-105" />
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Final CTA */}
      <div className="max-w-5xl mx-auto px-4 text-center py-12 relative z-10">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/20 rounded-[2.5rem] p-8 md:p-14 shadow-2xl">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-tight">Make history with us.</h2>
            <Link to="/register" className="inline-block bg-[#E4007C] text-white px-8 py-3.5 rounded-xl font-black text-base md:text-lg hover:scale-105 hover:shadow-pink-500/30 transition-all shadow-2xl uppercase tracking-widest">
              REGISTER NOW
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
