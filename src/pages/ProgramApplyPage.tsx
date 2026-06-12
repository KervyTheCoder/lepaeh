import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Phone, MessageSquare, Send, CheckCircle2, Calendar, MapPin, Info, ArrowRight, ChevronDown } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

const applyEvents = [
  {
    id: 'e-1',
    title: "Forum International du Leadership",
    date: "15 - 17 Octobre 2025",
    location: "Port-au-Prince, Haïti",
    category: "Conférence",
    image: "https://images.unsplash.com/photo-1475721027185-404cedc89f54?q=80&w=2070&auto=format&fit=crop",
    description: "Rejoignez les décideurs et visionnaires pour trois jours de débats intenses sur le futur de la gouvernance caribéenne."
  },
  {
    id: 'e-2',
    title: "Hackathon Civique 2025",
    date: "22 - 24 Novembre 2025",
    location: "Cap-Haïtien",
    category: "Innovation",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
    description: "48 heures pour coder le changement. Développez des outils numériques pour la transparence citoyenne."
  },
  {
    id: 'e-3',
    title: "Gala de l'Excellence LEAD",
    date: "12 Décembre 2025",
    location: "Pétion-Ville",
    category: "Networking",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop",
    description: "Célébration annuelle de nos diplômés et partenaires. Une soirée dédiée à l'impact et à la reconnaissance."
  }
];

const applyPrograms = [
  {
    id: 'p-1',
    title: "Gouvernance Territoriale",
    date: "Janvier 2026",
    location: "Formation Nationale",
    category: "Certificat",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    description: "Un cursus intensif de 6 mois pour les cadres des collectivités territoriales souhaitant moderniser leur gestion."
  },
  {
    id: 'p-2',
    title: "Mentorat Jeunes Leaders",
    date: "Février 2026",
    location: "Hybride (Online/Haïti)",
    category: "Accompagnement",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop",
    description: "Bénéficiez de l'expérience de mentors chevronnés pour propulser votre carrière dans le service public."
  },
  {
    id: 'p-3',
    title: "Innovation Publique",
    date: "Mars 2026",
    location: "Port-au-Prince",
    category: "Atelier Prospectif",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop",
    description: "Apprenez à utiliser le Design Thinking pour résoudre les défis complexes de l'administration haïtienne."
  }
];

export default function ProgramApplyPage() {
  const [activeTab, setActiveTab] = useState<'events' | 'programs'>('programs');
  const [selectedId, setSelectedId] = useState(applyPrograms[0].id);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleTabChange = (tab: 'events' | 'programs') => {
    setActiveTab(tab);
    const firstId = tab === 'events' ? applyEvents[0].id : applyPrograms[0].id;
    setSelectedId(firstId);
    setIsMobileMenuOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setIsMobileMenuOpen(false);
    if (window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const currentItems = activeTab === 'events' ? applyEvents : applyPrograms;
  const selectedItem = currentItems.find(item => item.id === selectedId) || currentItems[0];

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />
      
      <main className="pt-32 pb-20 px-6 lg:px-12 relative min-h-screen">
        {/* Title Header */}
        <div className="max-w-7xl mx-auto mb-12 text-center lg:text-left">
           <header className="mb-12">
             <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">ADMISSION & ENGAGEMENT</span>
             <h1 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-white">
               <span className="text-[#00209F] dark:text-blue-400">Portail de</span> <span className="text-[#E31837]">Candidature</span>
             </h1>
           </header>

           {/* Tabs Navigation */}
           <div className="flex items-center justify-center lg:justify-start gap-8 border-b border-black/5 dark:border-white/10 relative max-w-2xl">
              {[
                { id: 'events', label: 'Événements' },
                { id: 'programs', label: 'Programmes & Activités' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id as any)}
                  className={`pb-4 px-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group ${activeTab === tab.id ? 'text-[#00209F] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="tabUnderlineApply"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E31837]"
                    />
                  )}
                </button>
              ))}
           </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16 mt-16 lg:h-[calc(100vh-28rem)] relative overflow-hidden">
          
          {/* Mobile Selector Dropdown */}
          <div className="lg:hidden w-full relative z-20">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full p-5 rounded-2xl bg-[#f8fafc] dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-between font-bold text-sm text-[#002147] dark:text-white"
            >
              <div className="flex flex-col items-start">
                <span className="text-[8px] uppercase tracking-widest text-slate-400 mb-1">{selectedItem.category}</span>
                {selectedItem.title}
              </div>
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isMobileMenuOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#0f172a] rounded-2xl border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
                >
                  {currentItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full p-5 text-left border-b border-black/5 dark:border-white/5 last:border-0 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors ${selectedId === item.id ? "bg-[#E31837]/5 text-[#E31837]" : "text-slate-600 dark:text-gray-300"}`}
                    >
                      <span className="block text-[8px] font-black uppercase tracking-widest mb-1 opacity-50">{item.category}</span>
                      <span className="font-bold">{item.title}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Left Column: Fixed List (30% - Hidden on Mobile) */}
          <aside className="hidden lg:block w-[30%] shrink-0 h-full overflow-y-auto no-scrollbar pb-10">
            <div className="space-y-1">
                {currentItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full group text-left py-6 px-6 rounded-3xl transition-all duration-300 border mb-2 ${selectedId === item.id ? "bg-[#00209F]/5 border-[#00209F]/10 text-[#00209F] dark:text-blue-400 dark:bg-blue-400/5 dark:border-blue-400/10" : "bg-transparent border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"}`}
                  >
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black tracking-widest opacity-50 mb-1 uppercase">{item.category}</span>
                      <h3 className="text-sm font-bold font-serif tracking-tight leading-tight transition-transform group-hover:translate-x-1">
                        {item.title}
                      </h3>
                    </div>
                  </button>
                ))}

                <div className="mt-20 p-8 border-t border-black/5 dark:border-white/5">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed max-w-[200px] flex items-center gap-3">
                    <Info className="w-4 h-4 text-[#E31837]" />
                    Sélectionnez un élément pour remplir le formulaire de candidature dédié.
                  </p>
                </div>
            </div>
          </aside>

          {/* Right Column: Independent Scroll Zone (70% - Full width on Mobile) */}
          <div ref={detailRef} className="w-full lg:w-[70%] flex-1 relative lg:h-full lg:overflow-y-auto no-scrollbar scroll-mt-32 pb-32 lg:pb-20">
            {/* Signature Halos */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-20">
              <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-[#002147] blur-[150px] rounded-full" />
              <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-[#E31837] blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 p-[1px] rounded-[3.5rem] bg-transparent">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="w-full rounded-[3.5rem] bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-3xl card-glow overflow-hidden flex flex-col"
                >
                  {!isSubmitted ? (
                    <>
                      {/* Detailed Info Area */}
                      <div className="flex flex-col md:flex-row border-b border-white/10">
                        <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden group/img">
                          <img 
                            src={selectedItem.image} 
                            alt={selectedItem.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                             <div className="space-y-2">
                                <span className="inline-block px-3 py-1 rounded-full bg-[#E31837] text-[8px] font-black text-white uppercase tracking-widest">{selectedItem.category}</span>
                                <h2 className="text-2xl font-bold font-serif text-white">{selectedItem.title}</h2>
                             </div>
                          </div>
                        </div>
                        <div className="w-full md:w-1/2 p-8 lg:p-12 space-y-6 flex flex-col justify-center">
                          <div className="space-y-4">
                            <div className="flex items-center gap-4 text-slate-500 dark:text-gray-400 text-sm">
                              <Calendar className="w-4 h-4 text-[#E31837]" />
                              <span>{selectedItem.date}</span>
                            </div>
                            <div className="flex items-center gap-4 text-slate-500 dark:text-gray-400 text-sm">
                              <MapPin className="w-4 h-4 text-[#E31837]" />
                              <span>{selectedItem.location}</span>
                            </div>
                          </div>
                          <p className="text-sm font-light leading-relaxed text-slate-600 dark:text-gray-300">
                            {selectedItem.description}
                          </p>
                        </div>
                      </div>

                      {/* Integrated Application Form */}
                      <div className="p-8 lg:p-16">
                        <header className="mb-12">
                           <h3 className="text-2xl font-bold font-serif text-[#002147] dark:text-white flex items-center gap-4">
                              <span className="w-8 h-[1px] bg-[#E31837]" />
                              Formulaire d'Application
                           </h3>
                           <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mt-2">Réponse sous 15 jours ouvrables</p>
                        </header>

                        <form onSubmit={handleSubmit} className="space-y-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-[#E31837] ml-4">Nom & Prénom</label>
                              <div className="relative group">
                                <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-[#E31837] transition-colors" />
                                <input required type="text" placeholder="Votre nom complet" className="w-full min-h-[56px] pl-14 pr-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-[#E31837] ml-4">Adresse Email</label>
                              <div className="relative group">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-[#E31837] transition-colors" />
                                <input required type="email" placeholder="email@exemple.com" className="w-full min-h-[56px] pl-14 pr-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-[#E31837] ml-4">Téléphone</label>
                              <div className="relative group">
                                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-[#E31837] transition-colors" />
                                <input required type="tel" placeholder="+509 XXXX-XXXX" className="w-full min-h-[56px] pl-14 pr-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm" />
                              </div>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-widest text-[#E31837] ml-4">Vos Motivations</label>
                              <div className="relative group">
                                <MessageSquare className="absolute left-6 top-6 w-4 h-4 text-slate-300 group-focus-within:text-[#E31837] transition-colors" />
                                <textarea required rows={4} placeholder="Pourquoi souhaitez-vous participer à cette initiative ?" className="w-full pl-14 pr-6 py-6 rounded-3xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm resize-none" />
                              </div>
                            </div>
                          </div>

                          <div className="pt-8">
                            <button 
                              type="submit" 
                              className="w-full sm:w-auto px-16 py-6 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-[#E31837]/20 flex items-center justify-center gap-4 group"
                            >
                              Envoyer ma candidature
                              <Send className="w-4 h-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                            </button>
                            <p className="text-[8px] text-center sm:text-left text-slate-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-6">
                              * Vos données sont protégées par notre charte de confidentialité.
                            </p>
                          </div>
                        </form>
                      </div>
                    </>
                  ) : (
                    <div className="p-20 text-center space-y-8 min-h-[600px] flex flex-col justify-center items-center">
                       <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-10 border border-green-500/20 shadow-2xl shadow-green-500/10"
                       >
                         <CheckCircle2 className="w-12 h-12 text-green-500" />
                       </motion.div>
                       <h2 className="text-4xl font-bold font-serif text-slate-900 dark:text-white">Candidature <span className="text-green-500">Transmise</span></h2>
                       <p className="max-w-md mx-auto text-slate-500 dark:text-gray-400 font-light leading-relaxed">
                         Votre dossier pour <span className="font-bold text-[#E31837]">"{selectedItem.title}"</span> a été reçu avec succès. Un accusé de réception vous a été envoyé par email.
                       </p>
                       <div className="pt-10 flex flex-col sm:flex-row gap-6">
                         <button 
                          onClick={() => setIsSubmitted(false)}
                          className="px-10 py-4 rounded-full border border-black/10 dark:border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-slate-400 hover:text-[#002147] dark:hover:text-white"
                         >
                           Nouvelle Candidature
                         </button>
                         <a href="/" className="px-10 py-4 rounded-full bg-[#002147] dark:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-black dark:hover:bg-white/20 transition-all flex items-center gap-3">
                           Retour à l'accueil <ArrowRight className="w-4 h-4" />
                         </a>
                       </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
