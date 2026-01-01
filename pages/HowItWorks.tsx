import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent, defaultContent } from '../contexts/ContentContext';
import { 
  Rocket, 
  Globe, 
  Users, 
  Trophy, 
  Lightbulb, 
  ArrowRight, 
  Award, 
  MapPin,
  Briefcase,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Camera,
  Target,
  Send,
  // Fix: Added missing CheckCircle icon import from lucide-react
  CheckCircle
} from 'lucide-react';

const IconMap: Record<string, any> = {
  Rocket: Rocket,
  Globe: Globe,
  Users: Users,
  Trophy: Trophy,
  Lightbulb: Lightbulb,
  Award: Award,
  MapPin: MapPin,
  Briefcase: Briefcase
};

// Fix: Explicitly define FAQItem as a React.FC to resolve JSX type issues with standard props like 'key'
const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-pink-300 transition-colors group"
      >
        <span className="text-lg font-bold text-white pr-8 flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-all">?</span>
          {q}
        </span>
        {isOpen ? <ChevronUp size={20} className="text-pink-500 shrink-0" /> : <ChevronDown size={20} className="text-white/40 shrink-0" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-white/60 leading-relaxed font-medium pl-9">
          {a}
        </p>
      </div>
    </div>
  );
};

const HowItWorks: React.FC = () => {
  const { content } = useContent();
  
  // Robust data extraction with deep fallbacks to ensure content is NEVER missing
  const data = content.howItWorks || defaultContent.howItWorks;
  const hero = data.hero || defaultContent.howItWorks.hero;
  const stages = (data.stages && data.stages.length > 0) ? data.stages : defaultContent.howItWorks.stages;
  const timeline = (data.timeline && data.timeline.length > 0) ? data.timeline : defaultContent.howItWorks.timeline;
  const campusRound = data.campusRound || defaultContent.howItWorks.campusRound;
  
  // Extra sections based on screenshot
  const faqs = content.faq && content.faq.length > 0 ? content.faq : [
    { q: "Who can participate?", a: "Any current student at University of Rajshahi (Undergraduate, Masters, or PhD) is eligible to participate." },
    { q: "What is the team size?", a: "Teams must consist of 2 to 3 members. All members must be from Rajshahi University." },
    { q: "Do we need a fully operational startup?", a: "No. You can start with just an idea. The competition is designed to help you build and refine your business model." },
    { q: "Is there a registration fee?", a: "No, participation in the Hult Prize On-Campus program is completely free." },
    { q: "Can we change team members later?", a: "Generally, teams should stay consistent, but minor changes might be allowed before the Regional Summit with approval." },
    { q: "What is this year's theme?", a: "The theme changes every year (e.g., Redesigning Fashion, Food for Good). Check the home page or official Hult Prize website for the current Call to Action." }
  ];

  return (
    <div className="min-h-screen font-sans pb-20 text-white">
      
      {/* 1. HERO SECTION */}
      <div className="relative pt-24 pb-20 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-2xl ring-1 ring-white/10 animate-fade-in">
             <Rocket size={18} className="text-[#E4007C]" />
             <span className="text-xs font-black tracking-widest uppercase shadow-black drop-shadow-md text-white">
               {hero.badge || "THE ROAD TO $1M"}
             </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight drop-shadow-xl leading-tight animate-fade-in text-white uppercase">
            {hero.title || "How It Works"}
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md mb-10 animate-fade-in text-pink-100">
            {hero.subtitle || "Your step-by-step journey from a student at Rajshahi University to the global stage."}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5 animate-fade-in">
            <Link 
              to="/register" 
              className="px-10 py-4 rounded-2xl bg-white text-[#E4007C] font-black text-lg shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              Register Your Team <ArrowRight size={20} />
            </Link>
            <a 
              href="#journey" 
              className="px-10 py-4 rounded-2xl bg-transparent border-2 border-white/30 font-bold text-lg hover:bg-white/10 transition-all shadow-md flex items-center justify-center text-white"
            >
              Learn the Process
            </a>
          </div>
        </div>
      </div>

      {/* 2. OVERVIEW SECTION (Macro Stages) */}
      <div className="max-w-7xl mx-auto px-4 mb-32 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
           {stages.map((stage: any, i: number) => {
             const Icon = IconMap[stage.icon] || Globe;
             return (
               <div key={i} className="backdrop-blur-3xl border border-white/10 p-8 rounded-[2rem] transition-all group bg-white/5 hover:bg-white/10 flex flex-col items-center text-center">
                  <div className={`w-14 h-14 shrink-0 bg-white/10 text-white rounded-2xl flex items-center justify-center shadow-2xl transition-all group-hover:scale-110 mb-6 group-hover:bg-[#E4007C]`}>
                     <Icon className="text-white w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-black text-white leading-tight mb-2 uppercase tracking-wide">
                    {stage.title}
                  </h3>
                  <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest leading-relaxed">
                    {stage.desc}
                  </p>
               </div>
             );
           })}
        </div>
      </div>

      {/* 3. STEP-BY-STEP TIMELINE (Your Journey Starts Here) */}
      <div id="journey" className="max-w-5xl mx-auto px-4 py-10 relative z-10 mb-32">
         <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4 text-white uppercase tracking-tight">Your Journey Starts Here</h2>
            <div className="h-1.5 w-24 mx-auto rounded-full bg-white/30"></div>
         </div>

         <div className="space-y-4">
            {timeline.map((item: any, idx: number) => {
               return (
                 <div key={idx} className="flex group">
                    <div className="flex flex-col items-center mr-8">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm shadow-lg z-10 transition-all ${
                          idx % 2 === 0 ? 'bg-white text-[#E4007C]' : 'bg-[#E4007C] text-white'
                       }`}>
                          {item.step || (idx + 1)}
                       </div>
                       {idx !== timeline.length - 1 && <div className="h-full w-[2px] transition-colors my-2 rounded-full bg-white/20 group-hover:bg-white/40"></div>}
                    </div>
                    
                    <div className="pb-12 flex-1">
                       <div className="backdrop-blur-sm border border-white/10 p-8 rounded-3xl transition-all flex items-center gap-6 shadow-sm hover:translate-x-2 bg-white/5 hover:bg-white/10">
                          <div className="hidden sm:flex h-14 w-14 rounded-2xl items-center justify-center flex-shrink-0 bg-white/5">
                             <Users size={24} className="text-white/40 group-hover:text-[#E4007C] transition-colors" />
                          </div>
                          <div>
                             <h3 className="text-xl font-black mb-2 text-white">{item.title}</h3>
                             <p className="leading-relaxed text-white/50 text-sm font-medium">{item.desc}</p>
                          </div>
                       </div>
                    </div>
                 </div>
               );
            })}
         </div>
      </div>

      {/* 4. CAMPUS ROUND DETAIL (Phase 1) */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
         <div className="rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row bg-white border-white/10 text-gray-900">
            <div className="md:w-1/2 relative min-h-[400px]">
               <img 
                 src={campusRound.image || "https://ik.imagekit.io/98jduiccr/campus_round.jpg"} 
                 alt="Campus Round" 
                 className="absolute inset-0 w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
               <div className="absolute bottom-10 left-10 text-white z-10">
                  <span className="bg-white text-[#E4007C] text-[10px] font-black px-4 py-1.5 rounded-lg uppercase tracking-widest mb-3 inline-block shadow-lg">
                    {campusRound.badge || "PHASE 1"}
                  </span>
                  <h3 className="text-4xl font-black uppercase tracking-tight">{campusRound.title || "On Campus"}</h3>
               </div>
            </div>
            <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center bg-white">
               <h3 className="text-4xl font-black mb-8 text-gray-900 tracking-tight">{campusRound.heading || "The RU Campus Round"}</h3>
               <p className="mb-8 leading-relaxed font-medium text-gray-600">
                  {campusRound.description || "The Hult Prize On Campus program allows student leaders at Rajshahi University to organize their own local competition. This is the first phase of the global competition."}
               </p>
               <ul className="space-y-4">
                  {(campusRound.points || ["Form a team", "At least 1 RU member", "Choose social issue", "Pitch solution", "Fast-track winners"]).map((pt: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-gray-800 text-sm">
                      <CheckCircle className="text-[#E4007C] shrink-0" size={18} />
                      <span>{pt}</span>
                    </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>

      {/* 5. GOING GLOBAL (Phase 2) */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
         <div className="rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row-reverse bg-[#0a0512] border border-white/10">
            <div className="md:w-1/2 relative min-h-[450px]">
               <img 
                 src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000" 
                 alt="Regional Summits" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60"
               />
               <div className="absolute inset-0 bg-gradient-to-l from-[#7A1CAC]/40 to-transparent"></div>
               <div className="absolute bottom-10 left-10 text-white z-10">
                  <span className="bg-[#7A1CAC] text-white text-[10px] font-black px-4 py-1.5 rounded-lg uppercase tracking-widest mb-3 inline-block">PHASE 2</span>
                  <h3 className="text-4xl font-black uppercase tracking-tight">Regional Summits</h3>
               </div>
            </div>
            <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
               <div className="inline-block bg-[#E4007C] text-white px-6 py-2 rounded-lg font-black text-2xl mb-8 uppercase tracking-tighter">
                 Going Global
               </div>
               <p className="mb-6 leading-relaxed font-medium text-white/80 text-lg">
                  Winners from the Rajshahi University campus round advance to one of the Regional Summits. These are hosted in major cities like Dhaka, Bangkok, Nairobi, and more.
               </p>
               <p className="leading-relaxed font-medium text-white/60">
                  Here, you will pitch against top student teams from other universities across the region. It's an opportunity to network, learn, and showcase Bangladesh on an international platform.
               </p>
            </div>
         </div>
      </section>

      {/* 6. ACCELERATOR & FINALS TIERS */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Accelerator */}
            <div className="bg-[#A855F7] p-12 md:p-16 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
                  <Rocket size={120} />
               </div>
               <Rocket className="text-white mb-8" size={48} />
               <h3 className="text-4xl font-black mb-6 text-white uppercase tracking-tight">Global Accelerator</h3>
               <p className="text-white/80 font-bold mb-10 leading-relaxed text-lg">
                  A world-class 6-week program where the top startups from around the world converge. Teams receive mentorship, business training, and showcase Bangladesh on an international platform.
               </p>
               <div className="flex flex-wrap gap-4 pt-10 border-t border-white/20">
                  {["LONDON", "BOSTON", "ASHRIDGE"].map(city => (
                    <span key={city} className="text-xs font-black tracking-widest text-white/60">{city}</span>
                  ))}
               </div>
            </div>

            {/* Global Finals */}
            <div className="bg-[#F59E0B] p-12 md:p-16 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
                  <Trophy size={120} />
               </div>
               <Trophy className="text-white mb-8" size={48} />
               <h3 className="text-4xl font-black mb-6 text-white uppercase tracking-tight">Global Finals</h3>
               <p className="text-white font-bold mb-6 leading-relaxed text-lg">
                  The final 6 teams pitch at the United Nations Headquarters or in London to a panel of distinguished judges for the grand prize.
               </p>
               <div className="text-white font-black text-4xl mb-2 tracking-tighter">$1,000,000 USD</div>
               <div className="text-white/60 text-xs font-black uppercase tracking-widest">SEED CAPITAL</div>
            </div>
         </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 mb-32">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-white uppercase tracking-tight">Frequently Asked Questions</h2>
            <div className="h-1.5 w-20 mx-auto rounded-full bg-white/30"></div>
         </div>
         <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10">
            {faqs.map((faq: any, i: number) => (
               <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
         </div>
      </section>

      {/* 8. FINAL CTA BOX */}
      <section className="max-w-5xl mx-auto px-4">
         <div className="bg-white rounded-[3.5rem] p-16 md:p-24 text-center shadow-2xl relative overflow-hidden text-gray-900">
            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter leading-tight">Ready to change the world?</h2>
            <p className="text-xl md:text-2xl text-gray-500 font-bold mb-12 max-w-2xl mx-auto">
               The journey of a thousand miles begins with a single step. Join the movement at University of Rajshahi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
               <Link to="/register" className="w-full sm:w-auto px-12 py-5 bg-[#E4007C] text-white rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl">
                 Register Now
               </Link>
               <button className="w-full sm:w-auto px-12 py-5 bg-gray-100 text-gray-900 rounded-2xl font-black text-xl hover:bg-gray-200 transition-all">
                 Contact Director
               </button>
            </div>
         </div>
      </section>

    </div>
  );
};

export default HowItWorks;