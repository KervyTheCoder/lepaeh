import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, BookOpen, Star, Users, X, Award, Search, Filter } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

const allArchives = [
  {
    id: 'arch-1',
    title: "Gouvernance Territoriale & Leadership",
    year: "2024",
    status: "Promu",
    impact: "94% de réussite académique. 15 projets communautaires lancés dans 3 départements : Nord, Ouest et Sud.",
    graduates: 45,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    description: "Un programme intensif axé sur la gestion des collectivités locales et le leadership civique.",
    category: "Gouvernance",
    modules: 12,
    location: "National"
  },
  {
    id: 'arch-2',
    title: "Éducation, Civisme & Citoyenneté",
    year: "2023",
    status: "Archivé",
    impact: "60 bourses d'excellence octroyées. Plus de 200 citoyens formés aux bases du plaidoyer et de l'engagement civique.",
    graduates: 210,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
    description: "Sensibilisation aux droits et devoirs du citoyen haïtien dans un contexte démocratique.",
    category: "Éducation",
    modules: 8,
    location: "Port-au-Prince"
  },
  {
    id: 'arch-3',
    title: "Leadership pour la Jeunesse Haïtienne",
    year: "2022",
    status: "Archivé",
    impact: "Formation de 12 mentors locaux. Réseautage avec 5 institutions internationales pour des échanges culturels.",
    graduates: 32,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
    description: "Accompagnement des jeunes talents vers des rôles de leaders au sein de leurs communautés.",
    category: "Leadership",
    modules: 10,
    location: "Artibonite"
  },
  {
    id: 'arch-4',
    title: "Pôles Technologiques & Numériques",
    year: "2023",
    status: "Promu",
    impact: "5 startups technologiques créées par nos diplômés. Organisation du premier hackathon civique Haïtien.",
    graduates: 28,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    description: "Exploration des outils numériques comme leviers de développement socio-économique.",
    category: "Technologie",
    modules: 6,
    location: "Cap-Haïtien"
  },
  {
    id: 'arch-5',
    title: "Entrepreneuriat Social & Solidaire",
    year: "2021",
    status: "Archivé",
    impact: "Initialisation de 8 coopératives agricoles. Formation sur la gestion financière durable.",
    graduates: 56,
    image: "https://images.unsplash.com/photo-1454165833767-027ffea70288?q=80&w=2070&auto=format&fit=crop",
    description: "Bâtir des modèles économiques qui servent l'intérêt collectif et la solidarité nationale.",
    category: "Économie",
    modules: 9,
    location: "Sud"
  }
];

const otherPrograms = [
  {
    id: 'prog-1',
    title: "Startup Civic Hackathon",
    year: "Sept. 2025",
    status: "Bientôt",
    impact: "Objectif de 15 solutions technologiques pour Port-au-Prince. Un fonds d'incubation de 50,000 USD sera distribué.",
    graduates: 0,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
    description: "Un marathon de 48h pour concevoir des solutions numériques répondant aux défis urbains majeurs d'Haïti.",
    category: "Technologie",
    modules: 3,
    location: "Port-au-Prince"
  },
  {
    id: 'prog-2',
    title: "Programme Excellence 2026",
    year: "Jan. 2026",
    status: "Inscriptions",
    impact: "Attribution de 25 bourses complètes pour les universités locales. Mentorat dédié pour chaque boursier.",
    graduates: 0,
    image: "https://images.unsplash.com/photo-1523050335392-9bef867a4975?q=80&w=2070&auto=format&fit=crop",
    description: "Notre cycle annuel de bourses d'excellence pour les futurs bacheliers souhaitant s'orienter vers le leadership public.",
    category: "Éducation",
    modules: 5,
    location: "National"
  },
  {
    id: 'prog-3',
    title: "Mentorat Jeunes Leaders",
    year: "Continu",
    status: "Actif",
    impact: "Plus de 150 sessions de mentorat réalisées en 2024. Connexion avec 20 experts haïtiens de la diaspora.",
    graduates: 156,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop",
    description: "Mise en relation constante de nos diplômés avec des mentors de haut niveau pour accélérer leur carrière.",
    category: "Leadership",
    modules: 1,
    location: "International"
  }
];

export default function ArchivesPage() {
  const [activeTab, setActiveTab] = useState<'archives' | 'programmes'>('archives');
  const [selectedArchiveId, setSelectedArchiveId] = useState(allArchives[0].id);
  const [selectedProgramId, setSelectedProgramId] = useState(otherPrograms[0].id);
  
  const detailRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSelect = (id: string) => {
    if (activeTab === 'archives') {
      setSelectedArchiveId(id);
    } else {
      setSelectedProgramId(id);
    }
    
    if (window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentItems = activeTab === 'archives' ? allArchives : otherPrograms;
  const currentSelectedId = activeTab === 'archives' ? selectedArchiveId : selectedProgramId;
  const currentSelected = currentItems.find(item => item.id === currentSelectedId) || currentItems[0];

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />

      {/* Main Layout Container */}
      <section className="pt-32 pb-20 px-6 lg:px-12 relative min-h-[90vh]">
        
        {/* Title Header */}
        <div className="max-w-7xl mx-auto mb-12 text-center">
           <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">HÉRITAGE & MÉMOIRE</span>
           <h1 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-[#00209F] mb-12">Archives <span className="text-[#E31837]">Historiques</span></h1>
           
           {/* Interactive Tabs System */}
           <div className="flex items-center justify-center gap-12 border-b border-black/5 dark:border-white/10 relative max-w-2xl mx-auto">
              {[
                { id: 'archives', label: 'Formations Passées' },
                { id: 'programmes', label: 'Programmes Réalisés' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 px-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group ${activeTab === tab.id ? 'text-[#00209F] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="tabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E31837]"
                    />
                  )}
                </button>
              ))}
           </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 h-auto lg:h-[calc(100vh-32rem)] relative">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-8 lg:gap-16 h-full lg:overflow-hidden"
          >
            {/* Left Column: Fixed List (30%) */}
            <div className="w-full lg:w-[30%] shrink-0 h-auto lg:h-full lg:overflow-y-auto no-scrollbar pb-10">
              <div className="space-y-1">
                  {currentItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full group text-left py-5 flex items-center justify-between border-b border-black/5 dark:border-white/5 transition-all duration-300 ${currentSelectedId === item.id ? 'text-[#E31837] pl-4' : 'text-slate-500 hover:text-[#E31837]'}`}
                    >
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black tracking-widest text-slate-300 dark:text-gray-600 mb-1 uppercase">{item.category}</span>
                        <h3 className="text-sm sm:text-base font-bold font-serif tracking-tight leading-tight transition-transform">
                          {item.title}
                        </h3>
                      </div>
                      <span className="text-sm font-serif italic text-slate-300 dark:text-white/10 group-hover:text-[#E31837] ml-4 shrink-0">{item.year}</span>
                    </button>
                  ))}

                  <div className="mt-20 hidden lg:block text-left">
                    <p className="text-xs text-slate-400 font-light leading-relaxed max-w-[200px]">
                      {activeTab === 'archives' 
                        ? "L’histoire de LEAD HAÏTI à travers ses promotions. Un héritage gravé dans le développement des communautés."
                        : "Découvrez nos initiatives transversales et programmes de mentorat en cours de déploiement."}
                    </p>
                  </div>
              </div>
            </div>

            {/* Right Column: Independent Scroll Zone (70%) */}
            <div ref={detailRef} className="w-full lg:w-[70%] flex-1 relative min-h-[600px] lg:h-full lg:overflow-y-auto no-scrollbar scroll-mt-32 pb-20">
              <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.15]">
                <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-[#00209F] blur-[120px] rounded-full" />
                <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-[#E31837] blur-[120px] rounded-full opacity-50" />
              </div>

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSelected.id}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full rounded-[3.5rem] bg-[#f8fafc] dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-3xl card-glow overflow-hidden flex flex-col"
                  >
                    <div className="h-[280px] sm:h-[420px] relative overflow-hidden group/image">
                      <img 
                        src={currentSelected.image} 
                        alt={currentSelected.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] dark:from-[#030712] via-transparent to-transparent opacity-60" />
                      <div className="absolute top-8 left-8">
                        <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md border ${currentSelected.status === 'Promu' || currentSelected.status === 'Actif' ? 'bg-[#E31837]/10 border-[#E31837]/20 text-[#E31837]' : 'bg-black/20 border-white/20 text-white'}`}>
                          {currentSelected.status}
                        </div>
                      </div>
                    </div>

                    <div className="p-8 lg:p-16 space-y-12">
                      <div>
                        <span className="text-[10px] font-black tracking-[0.5em] text-[#00209F] dark:text-blue-400 uppercase mb-4 block">
                          {activeTab === 'archives' ? "ÉXCELLENCE ACADÉMIQUE" : "INITIATIVE DYNAMIQUE"}
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight leading-tight text-slate-900 dark:text-white mb-6">
                          {currentSelected.title}
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed">
                          {currentSelected.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Diplômés</p>
                            <p className="text-2xl font-mono text-[#00209F] dark:text-white">{currentSelected.graduates || "—"}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Période</p>
                            <p className="text-2xl font-serif italic text-[#E31837] leading-none mt-1">{currentSelected.year}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Modules</p>
                            <p className="text-2xl font-mono text-slate-600 dark:text-gray-400">{currentSelected.modules || "—"}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Pôle</p>
                            <p className="text-[10px] font-bold text-slate-700 dark:text-white truncate uppercase">{currentSelected.location}</p>
                         </div>
                      </div>

                      <div className="p-8 lg:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#00209F]/5 to-[#E31837]/5 border border-[#E31837]/10 relative group shadow-inner">
                         <Award className="absolute top-8 right-8 w-12 h-12 text-[#E31837]/20 group-hover:scale-110 transition-transform" strokeWidth={1} />
                         <p className="text-xs font-black text-[#E31837] uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                            <span className="w-8 h-[1px] bg-[#E31837]" />
                            Impact {activeTab === 'archives' ? "Social" : "Attendu"}
                         </p>
                         <p className="text-xl sm:text-2xl font-serif text-slate-800 dark:text-gray-100 font-medium leading-relaxed italic">
                            "{currentSelected.impact}"
                         </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

