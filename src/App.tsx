import React, { useState, useEffect, useRef } from 'react';
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useNavigate
} from 'react-router-dom';
import { 
  Sprout, 
  Search, 
  History, 
  Languages, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  ArrowRight,
  Info,
  Leaf,
  Wind,
  Sun,
  Droplets,
  CloudRain,
  Sparkles,
  Menu,
  X,
  Globe,
  ShieldCheck,
  Zap,
  Image,
  Mic
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { HistoryItem, Language, TRANSLATIONS } from './types';
import { GoogleGenAI, Type } from '@google/genai';

// --- Components ---

const Navbar = ({ language, toggleLanguage }: { language: Language, toggleLanguage: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const t = TRANSLATIONS[language];

  const navLinks = [
    { name: language === 'en' ? 'Home' : 'Karibu', path: '/' },
    { name: language === 'en' ? 'Diagnosis' : 'Utambuzi', path: '/dashboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-sage-900/80 backdrop-blur-2xl border-b border-white/5 px-8 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="bg-white/5 p-3 rounded-2xl shadow-xl shadow-white/10 group-hover:rotate-12 transition-all duration-500 border border-white/10">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-serif font-bold tracking-tight text-white">
            AgriSense <span className="text-sage-400 italic font-medium">AI</span>
          </h1>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative group",
                location.pathname === link.path ? "text-white" : "text-white/40 hover:text-white"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-sage-400 transition-all duration-300",
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          <button 
            onClick={toggleLanguage}
            className="group flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 text-white hover:bg-white/10 transition-all duration-500 font-bold text-[10px] uppercase tracking-widest border border-white/10 shadow-xl shadow-white/5"
          >
            <Globe className="w-4 h-4 text-sage-400 group-hover:rotate-180 transition-transform duration-700" />
            {language === 'en' ? t.swahili : t.english}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-sage-900/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-10 gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-3xl font-serif font-bold transition-colors",
                    location.pathname === link.path ? "text-white" : "text-white/20"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-white/5">
                <button 
                  onClick={() => { toggleLanguage(); setIsOpen(false); }}
                  className="flex items-center gap-4 text-white font-black uppercase tracking-[0.2em] text-xs"
                >
                  <Globe className="w-5 h-5 text-sage-400" />
                  {language === 'en' ? t.swahili : t.english}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black/20 border-t border-white/5 mt-32">
    <div className="max-w-7xl mx-auto px-8 py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-5 space-y-8">
          <div className="flex items-center gap-4">
            <div className="bg-white/5 p-3 rounded-2xl shadow-xl shadow-white/10 border border-white/10">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="font-serif text-4xl font-bold text-white tracking-tighter">AgriSense <span className="text-sage-400 italic">AI</span></span>
          </div>
          <p className="text-white/40 text-xl font-light leading-relaxed max-w-md font-serif italic">
            "The world's most advanced agricultural intelligence platform for smallholder farmers. 
            Bridging the gap between expert knowledge and field reality."
          </p>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2 space-y-8">
          <h4 className="font-black text-white text-[10px] uppercase tracking-[0.3em]">Platform</h4>
          <ul className="space-y-4 text-white/40 text-sm font-medium">
            <li><Link to="/dashboard" className="hover:text-white transition-colors">Diagnosis Tool</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Data Privacy</a></li>
          </ul>
        </div>
        <div className="md:col-span-2 space-y-8">
          <h4 className="font-black text-white text-[10px] uppercase tracking-[0.3em]">Connect</h4>
          <ul className="space-y-4 text-white/40 text-sm font-medium">
            <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Farmer Community</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Partnerships</a></li>
          </ul>
        </div>
        <div className="md:col-span-3 space-y-8">
          <h4 className="font-black text-white text-[10px] uppercase tracking-[0.3em]">Newsletter</h4>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:ring-2 focus:ring-white/10 focus:outline-none transition-all"
            />
            <button className="absolute right-2 top-2 bg-white/10 text-white p-2 rounded-xl hover:bg-white/20 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="pt-16 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-white/20 text-[10px] font-black uppercase tracking-widest">© 2026 AgriSense AI. All rights reserved.</p>
        <div className="flex gap-10 text-white/20 text-[10px] font-black uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ language }: { language: Language }) => {
  const navigate = useNavigate();
  const [displayLang, setDisplayLang] = useState<Language>(language);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayLang(prev => prev === 'en' ? 'sw' : 'en');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const t = TRANSLATIONS[displayLang];

  return (
    <div className="space-y-32 atmosphere-bg">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden pt-20">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            key={displayLang}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10 relative z-10"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 text-white text-[10px] font-black uppercase tracking-[0.3em] border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-sage-400" />
              {t.futureAgri}
            </div>
            <h1 className="hero-text text-white">
              {t.heroTitle.split(' ')[0]}<br/><span className="text-sage-400 italic font-medium">{t.heroTitle.split(' ')[1]}</span>
            </h1>
            <p className="text-white/40 text-2xl font-light leading-relaxed max-w-xl font-serif italic">
              "{t.heroSubtitle}"
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <button 
                onClick={() => navigate('/dashboard')}
                className="bg-white/5 text-white border border-white/10 px-12 py-6 rounded-3xl font-bold text-lg shadow-[0_20px_50px_-12px_rgba(255,255,255,0.1)] hover:bg-white/10 hover:scale-105 transition-all duration-500 flex items-center gap-4 group"
              >
                {t.startDiagnosis}
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-20 bg-emerald-500 rounded-full blur-[150px] opacity-10 animate-pulse" />
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200" 
                alt="Healthy Crops"
                className="relative rounded-[4rem] shadow-2xl organic-shadow transition-all duration-1000 group-hover:rotate-0 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 rounded-[4rem] border-[12px] border-white/10 pointer-events-none" />
            </div>
            
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute -bottom-12 -left-12 glass-card p-10 rounded-[3rem] animate-float border border-white/10"
            >
              <div className="flex items-center gap-6">
                <div className="bg-white/5 p-4 rounded-2xl shadow-xl border border-white/10">
                  <Zap className="w-8 h-8 text-sage-400" />
                </div>
                <div>
                  <div className="text-4xl font-display text-white">98%</div>
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{t.accuracyRate}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background Rail Text */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block">
          <div className="rail-text">SUSTAINABLE • INTELLIGENT • ACCESSIBLE • GLOBAL</div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="bg-sage-900 py-16 overflow-hidden rotate-[-1deg] scale-105 shadow-2xl">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex items-center gap-24 mx-12">
              <span className="text-white font-display text-6xl opacity-10">CROP DIAGNOSIS</span>
              <Sprout className="w-10 h-10 text-sage-400/30" />
              <span className="text-white font-display text-6xl opacity-10">PEST PREVENTION</span>
              <Leaf className="w-10 h-10 text-sage-400/30" />
              <span className="text-white font-display text-6xl opacity-10">YIELD OPTIMIZATION</span>
              <Sun className="w-10 h-10 text-sage-400/30" />
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-8 py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 text-white text-[10px] font-black uppercase tracking-[0.3em] border border-white/10">
              <Zap className="w-3.5 h-3.5 text-sage-400" />
              Core Capabilities
            </div>
            <h2 className="text-7xl font-serif font-bold text-white leading-[0.9] tracking-tight">Built for the<br/><span className="text-sage-400 italic">Modern Farmer.</span></h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-white/40 text-2xl font-light leading-relaxed font-serif italic">
              "We've combined deep agricultural science with intuitive design to create a tool that feels natural in the field."
            </p>
          </div>
        </div>

        <div className="bento-grid">
          <div className="lg:col-span-2 lg:row-span-2 glass-card p-12 rounded-[4rem] flex flex-col justify-between group hover:bg-white/5 transition-all duration-700 border border-white/5">
            <div className="space-y-8">
              <div className="bg-white/5 w-16 h-16 rounded-3xl flex items-center justify-center text-white group-hover:bg-sage-400 group-hover:text-sage-900 transition-colors duration-700 shadow-2xl border border-white/10">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-serif font-bold text-white group-hover:text-sage-400 transition-colors duration-700">Multilingual Support</h3>
              <p className="text-white/40 text-lg font-light leading-relaxed group-hover:text-white transition-colors duration-700">
                Available in English and Swahili to serve farmers across East Africa, ensuring no one is left behind.
              </p>
            </div>
            <div className="pt-10 flex gap-3">
              <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-black text-white/40 uppercase tracking-widest border border-white/10 group-hover:bg-white/10 group-hover:text-white group-hover:border-white/10">English</div>
              <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-black text-white/40 uppercase tracking-widest border border-white/10 group-hover:bg-white/10 group-hover:text-white group-hover:border-white/10">Swahili</div>
            </div>
          </div>

          <div className="lg:col-span-2 glass-card p-12 rounded-[4rem] space-y-8 group hover:bg-white/5 transition-all duration-500 border border-white/5">
            <div className="bg-emerald-500/10 w-16 h-16 rounded-3xl flex items-center justify-center text-emerald-400 group-hover:bg-white group-hover:text-sage-900 transition-all duration-500 shadow-xl border border-emerald-500/20">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-white">Expert Verified</h3>
            <p className="text-white/40 font-light leading-relaxed">
              Our AI models are trained on vast agricultural datasets and verified by local experts.
            </p>
          </div>

          <div className="lg:col-span-2 glass-card p-12 rounded-[4rem] space-y-8 group hover:bg-white/5 transition-all duration-500 border border-white/5">
            <div className="bg-amber-500/10 w-16 h-16 rounded-3xl flex items-center justify-center text-amber-400 group-hover:bg-white group-hover:text-sage-900 transition-all duration-500 shadow-xl border border-amber-500/20">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-white">Instant Results</h3>
            <p className="text-white/40 font-light leading-relaxed">
              Get diagnosis and solutions in seconds, even on low-bandwidth connections.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-8 py-40 bg-black/20 border border-white/5 rounded-[5rem] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.3em] border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-sage-400" />
              Farmer Impact
            </div>
            <h2 className="text-7xl font-serif font-bold leading-[0.9] tracking-tight">Trusted by over<br/><span className="text-sage-400 italic">50,000 farmers.</span></h2>
            <p className="text-sage-200 text-2xl font-light leading-relaxed font-serif italic max-w-xl">
              "AgriSense AI has transformed how we manage our maize crops. The instant diagnosis saved our harvest this season."
            </p>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-sage-800 border-2 border-sage-700 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" alt="Farmer" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="text-xl font-serif font-bold">Samuel M.</div>
                <div className="text-[10px] font-black text-sage-500 uppercase tracking-widest">Maize Farmer, Kenya</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Yield Increase", value: "+35%" },
              { label: "Pest Reduction", value: "-60%" },
              { label: "Input Savings", value: "20%" },
              { label: "User Rating", value: "4.9/5" }
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[3rem] space-y-4 hover:bg-white/10 transition-all duration-500">
                <div className="text-5xl font-display text-sage-400">{stat.value}</div>
                <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const DashboardPage = ({ language }: { language: Language }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentResult, setCurrentResult] = useState<HistoryItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsEndRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    if (currentResult && resultsEndRef.current) {
      resultsEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentResult]);

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/history');
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error('Failed to fetch history');
    }
  };

  const handleDiagnose = async (textToDiagnose?: string) => {
    const query = textToDiagnose || input;
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      // Initialize Gemini AI in the frontend
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = 'gemini-3-flash-preview';
      
      const systemInstruction = language === 'sw' 
        ? "Wewe ni mtaalamu wa kilimo unayesaidia mkulima mdogo katika Afrika Mashariki. Toa: 1. Utambuzi (Diagnosis), 2. Chanzo (Cause), 3. Suluhisho la hatua kwa hatua (Step-by-step solution), 4. Hatua za kuzuia (Preventive measures). Weka maelezo kuwa rahisi, ya vitendo, na rahisi kuelewa. Epuka lugha ngumu ya kitaalamu. Jibu kwa Kiswahili."
        : "You are an agricultural expert helping a smallholder farmer in East Africa. Provide: 1. Diagnosis, 2. Cause, 3. Step-by-step solution, 4. Preventive measures. Keep the explanation simple, practical, and easy to understand. Avoid technical jargon. Respond in English.";

      const response = await ai.models.generateContent({
        model,
        contents: `The farmer says: "${query}"`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diagnosis: { type: Type.STRING },
              cause: { type: Type.STRING },
              solution: { type: Type.ARRAY, items: { type: Type.STRING } },
              prevention: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['diagnosis', 'cause', 'solution', 'prevention']
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      
      const historyItem = {
        id: Date.now().toString(),
        input: query,
        result,
        timestamp: new Date().toISOString(),
        language
      };

      // Save to history on the server
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(historyItem),
      });

      setCurrentResult(historyItem);
      setHistory(prev => [historyItem, ...prev].slice(0, 20));
      if (!textToDiagnose) setInput('');
    } catch (err) {
      console.error('Diagnosis Error:', err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-16">
          <header className="space-y-6">
            <h2 className="text-6xl font-serif font-bold text-white tracking-tight leading-none">Diagnosis<br/><span className="text-sage-400 italic">Dashboard</span></h2>
            <p className="text-white/40 text-xl font-light max-w-xl">{t.subtitle}</p>
          </header>

          {/* Input Area (Gemini Style) */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-sage-400/20 rounded-[2.5rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700"></div>
            <div className="relative bg-white/5 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl p-4 border border-white/5 flex flex-col gap-4">
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleDiagnose();
                  }
                }}
                placeholder={t.inputPlaceholder}
                rows={1}
                className="w-full bg-transparent border-none focus:ring-0 text-white text-xl placeholder:text-white/20 font-light font-serif resize-none min-h-[60px] max-h-[200px] custom-scrollbar py-2"
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = `${target.scrollHeight}px`;
                }}
              />
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4">
                  <button className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-sage-400 transition-all">
                    <Image className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-sage-400 transition-all">
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
                <button 
                  onClick={() => handleDiagnose()}
                  disabled={loading || !input.trim()}
                  className={cn(
                    "p-3 rounded-2xl transition-all duration-500 flex items-center justify-center shadow-xl active:scale-95 group",
                    loading || !input.trim() 
                      ? "bg-white/5 text-white/20" 
                      : "bg-white text-sage-900 hover:bg-sage-100"
                  )}
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="bg-red-50/50 backdrop-blur-md p-8 rounded-[2rem] flex items-center gap-6 text-red-700 border border-red-100 shadow-xl"
              >
                <div className="bg-red-100 p-3 rounded-2xl"><AlertCircle className="w-6 h-6" /></div>
                <p className="font-bold text-lg">{error}</p>
              </motion.div>
            )}

            {currentResult && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-12"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sage-400 font-black uppercase tracking-[0.3em] text-[10px]">
                      <div className="w-8 h-[1px] bg-sage-400" />
                      Analysis Result
                    </div>
                    <h3 className="text-4xl font-serif font-bold text-white leading-tight">"{currentResult.input}"</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-card p-10 rounded-[3rem] space-y-6 group hover:bg-white/5 transition-all duration-500 border border-white/5">
                    <div className="flex items-center gap-4 text-white">
                      <div className="bg-white/5 p-3 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform duration-500 border border-white/10"><Info className="w-6 h-6 text-white" /></div>
                      <span className="font-serif text-2xl font-bold">{t.diagnosis}</span>
                    </div>
                    <p className="text-white leading-relaxed text-2xl font-medium font-serif italic">{currentResult.result.diagnosis}</p>
                  </div>
                  <div className="glass-card p-10 rounded-[3rem] space-y-6 group hover:bg-white/5 transition-all duration-500 border border-white/5">
                    <div className="flex items-center gap-4 text-amber-400">
                      <div className="bg-amber-500 p-3 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform duration-500"><AlertCircle className="w-6 h-6 text-white" /></div>
                      <span className="font-serif text-2xl font-bold">{t.cause}</span>
                    </div>
                    <p className="text-white/60 leading-relaxed font-light text-lg">{currentResult.result.cause}</p>
                  </div>
                  <div className="glass-card p-12 rounded-[4rem] space-y-10 md:col-span-2 group hover:bg-white/5 transition-all duration-500 border border-white/5">
                    <div className="flex items-center gap-4 text-white">
                      <div className="bg-emerald-600 p-3 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform duration-500"><CheckCircle2 className="w-6 h-6 text-white" /></div>
                      <span className="font-serif text-3xl font-bold">{t.solution}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                      {currentResult.result.solution.map((step, i) => (
                        <div key={i} className="flex gap-6 items-start group/step">
                          <span className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white/5 text-white border border-white/10 flex items-center justify-center text-sm font-black shadow-xl group-hover/step:scale-110 transition-transform duration-300">{i + 1}</span>
                          <p className="text-white/60 leading-relaxed font-light text-lg">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div ref={resultsEndRef} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="glass-card rounded-[3rem] p-10 sticky top-32 space-y-10 border border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 font-serif text-3xl font-bold text-white">
                <History className="w-7 h-7 text-sage-400" />
                {t.history}
              </div>
              <span className="bg-white/5 text-white border border-white/10 text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest shadow-lg">{history.length}</span>
            </div>
            <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentResult(item)}
                  className={cn(
                    "w-full text-left p-6 rounded-[2rem] border transition-all duration-500 group relative overflow-hidden",
                    currentResult?.id === item.id 
                      ? "bg-white/10 border-white/20 shadow-xl" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  )}
                >
                  {currentResult?.id === item.id && <div className="absolute left-0 top-0 bottom-0 w-2 bg-sage-400" />}
                  <div className="flex justify-between items-start mb-3">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-[0.2em]",
                      currentResult?.id === item.id ? "text-sage-400" : "text-white/20"
                    )}>
                      {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className={cn(
                    "text-lg font-serif font-bold line-clamp-2 leading-tight transition-colors",
                    currentResult?.id === item.id ? "text-sage-900" : "text-white/60 group-hover:text-white"
                  )}>{item.input}</p>
                </button>
              ))}
              {history.length === 0 && (
                <div className="text-center py-10 space-y-4">
                  <div className="bg-white/5 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto text-white/20">
                    <History className="w-8 h-8" />
                  </div>
                  <p className="text-white/20 font-light italic">{t.noHistory}</p>
                </div>
              )}
            </div>

            {/* Quick Tips */}
            <div className="pt-10 border-t border-white/5 space-y-8">
              <div className="flex items-center gap-4 font-serif text-2xl font-bold text-white">
                <Zap className="w-6 h-6 text-sage-400" />
                Quick Tips
              </div>
              <div className="space-y-4">
                {[
                  "Be specific about the crop type.",
                  "Describe the color and texture of leaves.",
                  "Mention any visible pests or insects.",
                  "Note if the problem is spreading."
                ].map((tip, i) => (
                  <div key={i} className="flex gap-4 items-start group">
                    <div className="w-2 h-2 rounded-full bg-white/10 mt-2 group-hover:bg-sage-400 transition-colors" />
                    <p className="text-white/40 font-light text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'sw' : 'en');

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-sage-900 text-white font-sans selection:bg-sage-200">
        <div className="noise-bg" />
        {/* Decorative Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sage-400 rounded-full blur-[120px]" />
        </div>

        <Navbar language={language} toggleLanguage={toggleLanguage} />

        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route path="/dashboard" element={<DashboardPage language={language} />} />
        </Routes>

        <Footer />

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}} />
      </div>
    </BrowserRouter>
  );
}
