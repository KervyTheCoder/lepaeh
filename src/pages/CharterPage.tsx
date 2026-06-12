import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  UserCheck, 
  Scale, 
  ArrowRight, 
  Gavel,
  Eye,
  FileCheck
} from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';

const Users = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ethicalPillars = [
  {
    title: 'Alliance Stratégique : Fondation SOGEBANK',
    description: 'Notre partenaire majeur pour l\'innovation éducative. Ensemble, nous déployons des ressources critiques pour transformer le paysage académique haïtien avec une rigueur bancaire et une vision sociale.',
    icon: ShieldCheck,
    width: 'w-full',
    accent: 'navy'
  },
  {
    title: 'Intégrité Suprême',
    description: 'La pierre angulaire de notre institution. Nous agissons avec une honnêteté radicale, assurant que chaque ressource confiée est gérée avec une précision absolue.',
    icon: UserCheck,
    width: 'w-[85%]',
    accent: 'red'
  },
  {
    title: 'Transparence Radicale',
    description: 'Une gouvernance ouverte sur le monde. Nos rapports et nos processus de décision sont entièrement accessibles à nos partenaires.',
    icon: Eye,
    width: 'w-[70%]',
    accent: 'navy'
  },
  {
    title: 'Excellence Opérationnelle',
    description: 'La recherche constante de la perfection dans l\'exécution. Nous ne tolérons aucun compromis sur la qualité de nos programmes.',
    icon: FileCheck,
    width: 'w-[55%]',
    accent: 'red'
  }
];

const articles = [
  {
    id: '01',
    title: 'Autonomie Institutionnelle',
    content: 'LEPAEH préserve son indépendance vis-à-vis de toute influence politique ou religieuse. Nos décisions sont guidées exclusivement par notre mission éducative et le bien commun de la communauté estudiantine et académique.',
    icon: Scale
  },
  {
    id: '02',
    title: 'Excellence Opérationnelle',
    content: 'Chaque membre s\'engage à viser le plus haut standard de qualité dans ses interventions. La médiocrité est exclue de nos processus ; nous favorisons l\'innovation et l\'amélioration continue comme normes de performance.',
    icon: FileCheck
  },
  {
    id: '03',
    title: 'Discrétion et Confidentialité',
    content: 'La protection des données et de la vie privée de nos bénéficiaires est sacrée. Tout membre a le devoir de réserve concernant les informations sensibles liées aux projets et aux personnes assistées.',
    icon: ShieldCheck
  },
  {
    id: '04',
    title: 'Responsabilité Citoyenne',
    content: 'L\'engagement au sein de LEPAEH implique d\'être un modèle de civisme. Les membres doivent respecter les lois de la République et promouvoir activement les valeurs démocratiques et le respect des institutions.',
    icon: Gavel
  }
];

export default function CharterPage() {
  const [activeArticleId, setActiveArticleId] = useState('01');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative">
      {/* Paper/Grain Texture Overlay */}
      <div className="fixed inset-0 z-0 opacity-10 dark:opacity-5 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
      
      <SecondaryNav />
      
      {/* 1. Preamble 'Manifesto' (L'Esprit) */}
      <header className="relative min-h-screen flex items-center overflow-hidden border-b border-black/5 dark:border-white/5 bg-white dark:bg-[#030712]">
        {/* Background Halos */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-40 transition-opacity">
          <HaloGradient color="navy" className="top-0 -left-1/4 w-[1000px] h-[1000px] blur-[120px]" />
          <HaloGradient color="red" className="bottom-0 -right-1/4 w-[800px] h-[800px] blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#E31837]/30 blur-[80px] pointer-events-none transition-opacity" />
            <span className="text-xs font-black tracking-[0.5em] uppercase text-[#E31837] block mb-8">
              MANIFESTE INSTITUTIONNEL
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-[#00209F] mb-12">
              L'Esprit de <span className="text-[#E31837]">Gouvernance</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 font-light italic leading-relaxed max-w-xl">
              "Agir au-delà de soi. Diriger par l'exemple. Bâtir pour Haïti. 
              La charte de la LEPAEH n'est pas un manuel de règles, 
              c'est le souffle vital de notre engagement citoyen."
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[80vh] lg:h-screen w-full lg:-mr-12"
          >
            <div className="absolute inset-0 bg-gradient-to-l from-[#030712]/40 to-transparent z-10 hidden lg:block" />
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop" 
              alt="High Governance" 
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
        </div>
      </header>

      {/* 2. Section 'Les 4 Piliers Éthiques' (Left Staircase Layout) */}
      <section className="py-32 px-6 bg-[#f8fafc] dark:bg-[#030712] transition-colors relative overflow-hidden">
        {/* Balanced Halos */}
        <div className="absolute top-1/2 right-0 w-[800px] h-[800px] -z-0 opacity-10 dark:opacity-30 translate-x-1/4 pointer-events-none transition-opacity">
          <HaloGradient color="red" className="w-full h-full blur-[120px]" />
        </div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] -z-0 opacity-5 dark:opacity-10 -translate-x-1/4 pointer-events-none transition-opacity">
          <HaloGradient color="navy" className="w-full h-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20">
            <h2 className="text-sm font-black tracking-[0.4em] uppercase text-slate-400 dark:text-gray-500 mb-4">
              FONDATIONS ÉTHIQUES & PARTENAIRES
            </h2>
            <div className="w-20 h-1 bg-[#E31837]" />
          </div>

          <div className="flex flex-col gap-6">
            {ethicalPillars.map((pillar: any, idx: number) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  delay: idx * 0.15, 
                  duration: 0.8, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className={`group relative overflow-hidden p-10 lg:p-14 ${pillar.width} transition-all duration-700 bg-white dark:bg-white/3 backdrop-blur-3xl border border-black/5 dark:border-white/5 rounded-[2.5rem] lg:rounded-r-none hover:bg-white/80 dark:hover:bg-white/8 hover:shadow-2xl dark:hover:shadow-none hover:translate-x-4 card-glow`}
              >
                {/* Iridescent Border Hover Effect */}
                <div className={`absolute left-0 top-0 bottom-0 w-[4px] bg-[#E31837] opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                  <div className={`p-6 rounded-2xl inline-flex items-center justify-center transition-all duration-500 ${
                    pillar.accent === 'navy' ? 'bg-[#00209F]/5 text-[#00209F] dark:text-blue-400' : 'bg-[#E31837]/5 text-[#E31837]'
                  } group-hover:scale-110 group-hover:rotate-6`}>
                    <pillar.icon className="w-10 h-10" strokeWidth={1} />
                  </div>
                  
                  <div className="text-left">
                    <h3 className="text-2xl lg:text-4xl font-bold font-serif mb-4 text-slate-900 dark:text-white tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed max-w-2xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Right Shadow Fade */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/10 dark:from-white/2 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Section 'Articles de Conduite' (Style Sidebar & Accordion) */}
      <section className="py-32 px-6 border-y border-black/5 dark:border-white/5 relative overflow-hidden">
        {/* Subtle Background Halos */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-5 dark:opacity-10 transition-opacity">
          <HaloGradient color="navy" className="top-1/4 right-0 w-[800px] h-[800px]" />
          <HaloGradient color="red" className="bottom-1/4 left-0 w-[600px] h-[600px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
          <div className="lg:col-span-4 sticky top-32">
            <h2 className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase mb-12">
              CODES DE CONDUITE
            </h2>
            <nav className="flex flex-col gap-2">
              {articles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => setActiveArticleId(article.id)}
                  className={`flex items-center gap-4 px-8 py-6 rounded-2xl text-left transition-all duration-500 group relative overflow-hidden ${
                    activeArticleId === article.id 
                    ? 'bg-slate-900 text-white shadow-xl' 
                    : 'text-slate-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span className={`text-[10px] font-black tracking-widest ${activeArticleId === article.id ? 'opacity-50' : 'text-[#E31837]'}`}>
                    ARTICLE {article.id}
                  </span>
                  <span className="font-semibold text-sm tracking-wide">
                    {article.title}
                  </span>
                  {activeArticleId === article.id && (
                    <motion.div 
                      layoutId="sidebar-active"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#E31837]"
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-8 min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              {articles.map((article) => (
                article.id === activeArticleId && (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="p-12 lg:p-20 rounded-[3rem] bg-white/40 dark:bg-white/5 backdrop-blur-3xl border border-black/5 dark:border-white/5 w-full relative card-glow"
                  >
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                      <article.icon className="w-48 h-48" strokeWidth={1} />
                    </div>
                    
                    <div className="relative z-10">
                      <div className="inline-flex h-14 w-14 rounded-2xl bg-[#E31837]/10 text-[#E31837] items-center justify-center mb-8">
                        <article.icon className="w-6 h-6" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-4xl lg:text-5xl font-bold font-serif mb-10 text-slate-900 dark:text-white tracking-tight">
                        {article.title}
                      </h3>
                      <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 font-light leading-[1.6]">
                        {article.content}
                      </p>
                      
                      <div className="mt-12 pt-12 border-t border-black/5 dark:border-white/5 flex items-center gap-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">APPLICATION IMMÉDIATE</span>
                        <div className="h-px flex-1 bg-black/5 dark:border-white/5" />
                        <ShieldCheck className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Engagement & Signature (Le Final) */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-20 w-px bg-gradient-to-b from-transparent via-[#E31837] to-transparent mx-auto mb-12" />
            <h2 className="text-4xl lg:text-6xl font-bold font-serif mb-10 tracking-tight text-[#00209F] dark:text-[#00209F]">
              Le Serment de <span className="text-[#E31837]">LEAD</span>
            </h2>
            <p className="text-xl text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-16">
              "En adhérant à cette charte, je m'engage solennellement à servir le projet éducatif haïtien avec intégrité, passion et excellence."
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 px-16 py-8 bg-gradient-to-r from-[#00209F] via-[#E31837] to-[#00209F] bg-[length:200%_100%] hover:bg-[100%_0%] transition-all duration-700 rounded-full text-white text-xs font-black tracking-[0.5em] uppercase shadow-2xl hover:shadow-red-600/30"
            >
              Signer l'Engagement
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00209F]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E31837]/5 blur-[120px] rounded-full pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
}

