
import React, { useState } from 'react';
import { Send, CheckCircle, Sparkles, User, Briefcase, GraduationCap, Phone, Mail, UserPlus, Info, Rocket, Search } from 'lucide-react';

export default function Registration() {
  const [activeTab, setActiveTab] = useState<'team' | 'individual'>('team');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, type: 'team' | 'individual') => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const apiURL = type === 'team' 
      ? "https://sheetdb.io/api/v1/wc0o99d2dn16z"
      : "https://sheetdb.io/api/v1/3h9y7w4wk1cmg";

    try {
      const response = await fetch(apiURL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      
      if (data.created >= 1) {
        setSuccess(true);
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        throw new Error("Submission failed.");
      }
    } catch (err) {
      setError("Submission error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const InputField = ({ label, name, type = "text", placeholder, required = false, icon: Icon }: any) => (
    <div className="space-y-3">
      <label className="text-sm font-black text-white/90 flex items-center gap-1.5 ml-1 tracking-tight">
        {label} {required && <span className="text-red-400 font-black">*</span>}
      </label>
      <div className="relative flex items-center group">
        <div className="absolute left-3 w-11 h-11 rounded-xl flex items-center justify-center bg-white/10 border-2 border-white/20 text-white z-20 transition-all group-focus-within:bg-[#E4007C] group-focus-within:border-[#E4007C]">
          {Icon && <Icon size={20} />}
        </div>
        <input 
          required={required} 
          name={name} 
          type={type} 
          placeholder={placeholder} 
          className="w-full pl-16 pr-6 py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-bold focus:bg-white/10 focus:border-white outline-none transition-all placeholder:text-white/20 shadow-sm text-base" 
        />
      </div>
    </div>
  );

  const SectionHeader = ({ title, subtitle, required = false, optional = false }: any) => (
    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-10 border-b border-white/10 pb-6">
      <div className="space-y-1">
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">
          {title}
        </h3>
        {subtitle && <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest leading-none">{subtitle}</p>}
      </div>
      <div className="flex gap-2">
        {required && <span className="text-[9px] font-black bg-[#E4007C] text-white px-2.5 py-1.5 rounded-lg uppercase tracking-[0.15em] shadow-lg">Required</span>}
        {optional && <span className="text-[9px] font-black bg-white/10 text-white px-2.5 py-1.5 rounded-lg uppercase tracking-[0.15em] shadow-lg">Optional</span>}
      </div>
    </div>
  );

  if (success) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-3xl p-12 rounded-[2.5rem] text-center max-w-lg w-full shadow-2xl animate-slide-up border border-white/10">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner ring-8 ring-green-500/10">
             <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-black mb-4 text-white tracking-tight leading-tight">Success!</h2>
          <p className="text-white/60 mb-10 font-bold text-lg leading-relaxed">Your registration is complete. Welcome to Hult Prize RU!</p>
          <button onClick={() => setSuccess(false)} className="w-full px-8 py-4 bg-[#E4007C] text-white rounded-xl font-black shadow-xl hover:scale-[1.02] transition-all text-lg">Submit Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 relative min-h-screen">
      <div className="max-w-5xl mx-auto relative z-10">
        
        <div className="text-center mb-16 animate-slide-up">
           <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full mb-8 shadow-xl">
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-white">Campus Round 2025</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-tight drop-shadow-2xl">Join the Movement</h1>
          <p className="text-lg md:text-2xl text-white/80 font-bold max-w-2xl mx-auto leading-relaxed">
            Register your team for the <span className="text-pink-300">2025 Hult Prize</span>.
          </p>
        </div>

        <div className="flex justify-center mb-16 animate-slide-up">
           <div className="bg-white/5 backdrop-blur-3xl p-1.5 rounded-3xl flex border border-white/10 w-full max-w-md shadow-xl overflow-hidden">
            <button 
              onClick={() => setActiveTab('team')} 
              className={`flex-1 py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest ${activeTab === 'team' ? 'bg-[#E4007C] text-white shadow-xl' : 'text-white/40 hover:bg-white/5'}`}
            >
              <Rocket size={16} /> Team
            </button>
            <button 
              onClick={() => setActiveTab('individual')} 
              className={`flex-1 py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest ${activeTab === 'individual' ? 'bg-white text-[#7A1CAC] shadow-xl' : 'text-white/40 hover:bg-white/5'}`}
            >
              <User size={16} /> Individual
            </button>
          </div>
        </div>

        <div className="animate-slide-up">
          {activeTab === 'team' ? (
            <form onSubmit={(e) => handleSubmit(e, 'team')} className="space-y-10 md:space-y-16">
              
              <div className="bg-white/10 backdrop-blur-3xl p-8 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-6 border border-white/20">
                 <div className="w-14 h-14 rounded-2xl bg-[#E4007C] flex items-center justify-center text-white shrink-0 shadow-xl">
                    <Info size={28} />
                 </div>
                 <div className="text-center md:text-left">
                    <h4 className="font-black text-white text-xl tracking-tight mb-1">Team Requirement</h4>
                    <p className="text-white/70 font-bold text-sm leading-relaxed">
                      Teams must have <span className="text-[#E4007C]">2 to 4 members</span>. At least 1 member must be from RU.
                    </p>
                 </div>
              </div>

              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Team Identity" subtitle="What's your collective vision called?" required />
                <InputField label="Team Name" name="teamName" placeholder="Enter Team Name" required icon={Sparkles} />
              </div>

              {/* Member 01 (Leader) */}
              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Member 01 (Leader)" subtitle="Primary contact & RU representative" required />
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <InputField label="Full Name" name="leader_name" placeholder="Full Name" required icon={User} />
                  </div>
                  <InputField label="Department" name="leader_department" placeholder="e.g. Finance (RU)" required icon={Briefcase} />
                  <InputField label="Year / Semester" name="leader_year" placeholder="e.g. 3rd Year" required icon={GraduationCap} />
                  <InputField label="Phone Number" name="leader_phone" type="tel" placeholder="017xxxxxxxx" required icon={Phone} />
                  <InputField label="Email Address" name="leader_email" type="email" placeholder="leader@email.com" required icon={Mail} />
                </div>
              </div>

              {/* Member 02 */}
              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Member 02" subtitle="The essential co-founder" required />
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <InputField label="Full Name" name="member2_name" placeholder="Full Name" required icon={User} />
                  </div>
                  <InputField label="Department / Uni" name="member2_department" placeholder="e.g. RU / DU / NSU" required icon={Briefcase} />
                  <InputField label="Year / Semester" name="member2_year" placeholder="Year / Semester" required icon={GraduationCap} />
                  <InputField label="Phone Number" name="member2_phone" placeholder="017xxxxxxxx" required icon={Phone} />
                  <InputField label="Email Address" name="member2_email" placeholder="email@example.com" required icon={Mail} />
                </div>
              </div>

              {/* Member 03 */}
              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Member 03" subtitle="Third team member" optional />
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <InputField label="Full Name" name="member3_name" placeholder="Full Name" icon={User} />
                  </div>
                  <InputField label="Department / Uni" name="member3_department" placeholder="e.g. RU / DU / NSU" icon={Briefcase} />
                  <InputField label="Year / Semester" name="member3_year" placeholder="Year / Semester" icon={GraduationCap} />
                  <InputField label="Phone Number" name="member3_phone" placeholder="017xxxxxxxx" icon={Phone} />
                  <InputField label="Email Address" name="member3_email" placeholder="email@example.com" icon={Mail} />
                </div>
              </div>

              {/* Member 04 */}
              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Member 04" subtitle="Fourth team member" optional />
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <InputField label="Full Name" name="member4_name" placeholder="Full Name" icon={User} />
                  </div>
                  <InputField label="Department / Uni" name="member4_department" placeholder="e.g. RU / DU / NSU" icon={Briefcase} />
                  <InputField label="Year / Semester" name="member4_year" placeholder="Year / Semester" icon={GraduationCap} />
                  <InputField label="Phone Number" name="member4_phone" placeholder="017xxxxxxxx" icon={Phone} />
                  <InputField label="Email Address" name="member4_email" placeholder="email@example.com" icon={Mail} />
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] shadow-xl border border-white/10">
                <SectionHeader title="Final Details" subtitle="How did you find us?" required />
                <InputField label="Reference / Referral" name="reference" placeholder="e.g. Campus Ambassador, Facebook, Friend" required icon={Search} />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full py-6 md:py-8 rounded-[2rem] bg-[#E4007C] text-white font-black text-xl md:text-2xl shadow-2xl hover:scale-101 active:scale-98 transition-all flex items-center justify-center gap-4 mt-8 mb-20 uppercase tracking-widest"
              >
                 {isSubmitting ? 'Submitting...' : <><Send size={24} /> Register Team</>}
              </button>
            </form>
          ) : (
            <div className="max-w-2xl mx-auto mb-20">
               <div className="bg-white/5 backdrop-blur-3xl p-10 md:p-16 rounded-[3.5rem] shadow-xl border border-white/10 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-[#7A1CAC]"></div>
                  
                  <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center text-white mx-auto mb-8 shadow-inner ring-4 ring-white/5">
                     <UserPlus size={36} />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Need a Team?</h3>
                  <p className="text-white/50 mb-12 font-bold text-base leading-relaxed">
                    Sign up alone and we'll match you with a team during our networking sessions!
                  </p>
                  
                  <form onSubmit={(e) => handleSubmit(e, 'individual')} className="text-left space-y-8">
                    <InputField label="Full Name" name="name" placeholder="Your Name" required icon={User} />
                    <div className="grid md:grid-cols-2 gap-8">
                       <InputField label="Department" name="department" placeholder="Your Department" required icon={Briefcase} />
                       <InputField label="Year / Semester" name="year" placeholder="Year / Semester" required icon={GraduationCap} />
                    </div>
                    <InputField label="Phone Number" name="phone" placeholder="017xxxxxxxx" required icon={Phone} />
                    <InputField label="Email Address" name="email" placeholder="you@example.com" required icon={Mail} />
                    <InputField label="Reference / Referral" name="reference" placeholder="e.g. Facebook, Friend" required icon={Search} />
                    
                    <button 
                      type="submit" 
                      disabled={isSubmitting} 
                      className="w-full py-6 rounded-2xl bg-[#7A1CAC] text-white font-black text-xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4 mt-8 uppercase tracking-widest"
                    >
                       {isSubmitting ? 'Processing...' : <><Send size={22} /> Join Individually</>}
                    </button>
                  </form>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
