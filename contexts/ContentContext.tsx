
import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const DEFAULT_URL = 'https://zuwagfyhjliethjvpkcd.supabase.co';
const DEFAULT_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1d2FnZnloamxpZXRoanZwa2NkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5MTk5NDcsImV4cCI6MjA4MDQ5NTk0N30.DueX3YPGxTnssbrhRsm5viokIg1dSOhyqDiVG3AHG5k'; 

const STORAGE_KEY_URL = 'hult_supabase_url';
const STORAGE_KEY_KEY = 'hult_supabase_key';

// Deep merge utility to safely combine default and fetched content
const deepMerge = (target: any, source: any) => {
  const result = { ...target };
  if (!source) return result;
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
};

export const defaultContent = {
  logo: "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png",
  hero: {
    badge: "🚀 THE NOBEL PRIZE FOR STUDENTS",
    title: "Leading a Generation to Change the World",
    subtitle: "Join the Hult Prize at University of Rajshahi 2025 on-campus program and turn your idea into a startup.",
    ctaRegister: "Register Your Team",
    ctaLearn: "Learn More",
    heroImage: "https://ik.imagekit.io/98jduiccr/filters_quality(70).webp"
  },
  committee: {
    title: "Organizing Committee",
    year: "2025-2026"
  },
  homeFeatures: [
    { title: "Launch a Startup", desc: "Transform your idea into a real business with mentorship and support from industry experts.", icon: "Lightbulb", bg: "bg-[#E4007C]" },
    { title: "Global Network", desc: "Connect with changemakers from around the world and become part of the global Hult Prize community.", icon: "Globe", bg: "bg-[#7A1CAC]" },
    { title: "Point of Impact", desc: "Compete for the chance to win $1,000,000 in seed capital to scale your social enterprise.", icon: "Rocket", bg: "bg-black" }
  ],
  about: {
    mission: "The Hult Prize challenges young people to solve the world's most pressing issues through social entrepreneurship. Every year, one winning team receives $1M USD in seed capital to launch their startup.",
    vision: "To create a world where young people are the leaders of change, building sustainable businesses that impact millions of lives.",
    campusProgram: "At University of Rajshahi, we bring this global movement to our campus, providing training, mentorship, and a platform for students to showcase their innovative ideas."
  },
  faq: [
    { q: "Who can participate?", a: "Any current student of University of Rajshahi (Undergrad, Masters, or PhD) is welcome! We celebrate diversity across all departments." },
    { q: "Do I need a team?", a: "You can register individually or as a team of 2-4 members. We host networking sessions to help individuals find their perfect match." },
    { q: "What is the prize?", a: "Teams compete for a spot in the Global Accelerator and the chance to pitch for $1,000,000 USD in seed capital at the United Nations." }
  ],
  howItWorks: {
    hero: {
      badge: "The Road to $1M",
      title: "How It Works",
      subtitle: "Your step-by-step journey from a student at Rajshahi University to the global stage."
    },
    stages: [
      { title: "On Campus", desc: "Win at University of Rajshahi", icon: "MapPin", color: "bg-[#E4007C]" },
      { title: "Regional Summit", desc: "Compete against Asia's Best", icon: "Globe", color: "bg-[#7A1CAC]" },
      { title: "Accelerator", desc: "Refine Your Business in London", icon: "Rocket", color: "bg-black" },
      { title: "Global Finals", desc: "Pitch for $1,000,000 USD", icon: "Trophy", color: "bg-[#FBBF24]" },
    ],
    timeline: [
      { step: 1, title: "Form Your Team", desc: "Gather 2-4 students. At least 1 must be a current student from RU. Mix majors for better skills.", icon: "Users" },
      { step: 2, title: "Register Online", desc: "Submit your team details through our portal before the deadline.", icon: "Briefcase" },
      { step: 3, title: "Workshops & Mentoring", desc: "Attend campus sessions to refine your problem statement and solution.", icon: "Lightbulb" },
      { step: 4, title: "Campus Finals", desc: "Pitch your idea to judges at Rajshahi University.", icon: "Award" },
      { step: 5, title: "Regional Summits", desc: "Winners advance to compete in cities like Dhaka, Bangkok, or Nairobi.", icon: "Globe" },
      { step: 6, title: "Global Accelerator", desc: "Top teams spend 6 weeks being mentored by world-class experts.", icon: "Rocket" },
      { step: 7, title: "Global Finals", desc: "The top 6 teams pitch at the UN/London for the $1M prize.", icon: "Trophy" },
    ],
    campusRound: {
      badge: "Phase 1",
      title: "On Campus",
      heading: "The RU Campus Round",
      description: "The Hult Prize On Campus program allows student leaders at Rajshahi University to organize their own local competition. This is the first phase of the global competition.",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1000",
      points: [
        "Form a team of 2-4 current students",
        "At least 1 member must be from RU",
        "Choose a social issue aligned with this year's theme",
        "Pitch your solution to industry judges",
        "Winning team fast-tracks to the Regional Summit"
      ]
    }
  },
  team: [], 
  activities: [],
  results: [],
  events: [],
  sponsors: [],
  photographyWinners: [],
  footer: {
    text: "Leading a generation to change the world. The official Hult Prize On-Campus program at University of Rajshahi.",
    email: "hultprize.ru2026@gmail.com",
    facebook: "https://www.facebook.com/hultprize.rajshahiuniversity",
    instagram: "https://www.instagram.com/hultprize.ru/"
  },
  config: {
    hiddenMenus: [],
    showDarkModeToggle: false,
    menuLabels: {
      '/': 'Home',
      '/events': 'Events',
      '/activities': 'Activities',
      '/how-it-works': 'How it Works',
      '/team': 'Team',
      '/about': 'About',
      '/results': 'Results'
    }
  }
};

const ContentContext = createContext<any>(null);

export const ContentProvider = ({ children }: any) => {
  const [content, setContent] = useState(defaultContent);
  const [supabaseClient, setSupabaseClient] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const isDarkMode = true; 
  const [config, setConfig] = useState({ url: DEFAULT_URL, key: DEFAULT_KEY });

  useEffect(() => {
    const initSupabase = async () => {
      const storedUrl = localStorage.getItem(STORAGE_KEY_URL) || DEFAULT_URL;
      const storedKey = localStorage.getItem(STORAGE_KEY_KEY) || DEFAULT_KEY;
      setConfig({ url: storedUrl, key: storedKey });

      try {
        const isKeyValid = storedKey && storedKey.startsWith('ey');
        if (storedUrl && isKeyValid) {
          const client = createClient(storedUrl, storedKey);
          setSupabaseClient(client);
          const { data, error } = await client.from('site_content').select('data').eq('id', 1).single();
          if (!error && data && data.data) {
            // Use deep merge to ensure nested properties like 'hero.badge' exist
            setContent(deepMerge(defaultContent, data.data));
            setIsConnected(true);
          }
        }
      } catch (e) {
        console.error("Supabase Initialization Failed", e);
      } finally {
        setTimeout(() => setIsLoading(false), 300);
      }
    };
    initSupabase();
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const saveCredentials = (url: string, key: string) => {
    if (url) localStorage.setItem(STORAGE_KEY_URL, url);
    if (key) localStorage.setItem(STORAGE_KEY_KEY, key);
    window.location.reload(); 
  };

  const updateContent = async (newContent: any): Promise<boolean> => {
    setContent(newContent);
    if (supabaseClient) {
      try {
        const { error } = await supabaseClient.from('site_content').upsert({ id: 1, data: newContent });
        return !error;
      } catch (e) {
        return false;
      }
    }
    return true;
  };

  const toggleDarkMode = () => {}; 

  if (isLoading) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0512] text-white">
            <div className="relative">
              <div className="absolute inset-0 bg-[#E4007C] blur-[60px] opacity-20 animate-pulse"></div>
              <img src={content.logo || "https://ik.imagekit.io/98jduiccr/craiyon_115508_image.png"} className="h-16 w-auto brightness-0 invert opacity-10 animate-pulse mb-8" alt="Hult Prize Logo" />
              <div className="w-12 h-0.5 bg-white/10 mx-auto rounded-full overflow-hidden">
                <div className="h-full bg-[#E4007C] w-1/2 animate-[loading_1.5s_infinite]"></div>
              </div>
            </div>
        </div>
    );
  }

  return (
    <ContentContext.Provider value={{ 
      content, 
      updateContent, 
      saveCredentials,
      isConnected,
      isLoading,
      supabaseClient, 
      config,
      isDarkMode,
      toggleDarkMode
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
