import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Clock, Calendar, Sparkles } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';

const articles = [
  {
    id: 1,
    title: "L'éducation, levier fondamental de la reconstruction d'Haïti",
    excerpt: "Pourquoi investir dans le capital humain est la seule voie durable vers une souveraineté nationale réelle et une économie prospère.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
    category: "Éditorial",
    date: "12 Juin 2026",
    readTime: "8 min",
    size: "large",
    isNew: true,
    tags: ["Éducation", "Souveraineté"]
  },
  {
    id: 2,
    title: "Pôles Technologiques : Un projet pilote à Cap-Haïtien",
    excerpt: "Retour sur l'implantation de notre premier centre d'innovation numérique.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    category: "Projets",
    date: "05 Juin 2026",
    readTime: "5 min",
    size: "medium",
    isNew: true,
    tags: ["Innovation", "Technologie"]
  },
  {
    id: 3,
    title: "Leadership et Civisme",
    excerpt: "Comment former les citoyens de demain dès aujourd'hui.",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
    category: "Pédagogie",
    date: "01 Juin 2026",
    readTime: "4 min",
    size: "small",
    isNew: false,
    tags: ["Leadership", "Civisme"]
  },
  {
    id: 4,
    title: "Impact du Mentorat",
    excerpt: "Témoignage de Jean-Clarel sur son parcours avec LEPAEH.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
    category: "Impact",
    date: "28 Mai 2026",
    readTime: "6 min",
    size: "small",
    isNew: false,
    tags: ["Impact", "Mentor"]
  },
  {
    id: 5,
    title: "Innovation Sociale : Les nouveaux modèles",
    excerpt: "Analyse des tendances qui transforment l'éducation en Haïti.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    category: "Recherche",
    date: "22 Mai 2026",
    readTime: "10 min",
    size: "medium",
    isNew: false,
    tags: ["Innovation", "Éducation"]
  }
];

const allTags = ["Tous", "Éducation", "Leadership", "Innovation", "Technologie", "Civisme", "Impact"];

export default function ArticlesPage() {
  const [selectedTag, setSelectedTag] = useState("Tous");
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredArticles = selectedTag === "Tous" 
    ? articles 
    : articles.filter(article => article.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />
      
      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4">Magazine Numérique</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-blue-400">Nos</span> <span className="text-[#E31837]">Articles</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-12">
              Analyses, éditoriaux et récits d'impact. Explorez les réflexions qui forgent le futur de l'éducation en Haïti.
            </p>

            {/* Global Theme Filters */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                    selectedTag === tag 
                      ? "bg-[#00209F] border-[#00209F] text-white shadow-xl shadow-[#00209F]/20 scale-105" 
                      : "bg-white/50 dark:bg-white/5 border-black/5 dark:border-white/10 text-slate-400 hover:text-[#E31837] hover:border-[#E31837]/30"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:min-h-[1000px]">
          {filteredArticles.map((article, idx) => {
            let colSpan = "md:col-span-1";
            let rowSpan = "md:row-span-1";
            
            if (article.size === "large") {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-2";
            } else if (article.size === "medium") {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-1";
            }

            return (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`group relative rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/5 bg-white/70 dark:bg-white/3 backdrop-blur-xl flex flex-col ${colSpan} ${rowSpan} shadow-sm dark:shadow-none hover:shadow-2xl dark:hover:shadow-none transition-all duration-500 card-glow`}
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-30 group-hover:opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] dark:from-[#030712] via-[#f8fafc]/40 dark:via-[#030712]/40 to-transparent opacity-90 dark:opacity-100" />
                </div>

                {/* Reveal Halo on Hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] z-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                  <HaloGradient color={idx % 2 === 0 ? "navy" : "red"} className="w-full h-full" />
                </div>

                <div className="relative z-10 flex flex-col h-full p-8 md:p-12 justify-end">
                  <div className="flex flex-wrap items-center gap-2 mb-6 cursor-default">
                    {article.isNew && (
                      <span className="px-3 py-1 rounded-full bg-[#E31837] text-[9px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-red-500/20">
                        Nouveau
                      </span>
                    )}
                    {article.tags.map(tag => (
                      <button 
                        key={tag} 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTag(tag);
                        }}
                        className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all shadow-lg ${
                          selectedTag === tag 
                            ? "bg-[#E31837] text-white shadow-red-500/20" 
                            : "bg-[#00209F] text-white shadow-navy-500/20 hover:bg-[#E31837]"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                    <div className="ml-auto flex items-center gap-2 text-[9px] text-gray-400 font-bold uppercase tracking-widest bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Clock className="w-3 h-3 text-[#E31837]" />
                      {article.readTime}
                    </div>
                  </div>

                  <h2 className={`font-serif italic font-bold tracking-tight mb-6 group-hover:text-[#E31837] dark:group-hover:text-[#ff4f6a] transition-all duration-300 block leading-[1.1] ${article.size === 'large' ? 'text-3xl md:text-5xl lg:text-7xl text-slate-900 dark:text-white' : 'text-xl md:text-3xl text-slate-900 dark:text-gray-200'}`}>
                    {article.title}
                  </h2>

                  {(article.size === 'large' || article.size === 'medium') && (
                    <p className="text-gray-500 dark:text-gray-400 font-light text-sm md:text-base leading-relaxed mb-8 max-w-xl line-clamp-2 md:line-clamp-none">
                      {article.excerpt}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/5 dark:border-white/5">
                    <div className="flex items-center gap-2 text-[9px] text-gray-500 font-bold uppercase tracking-[0.2em]">
                      <Calendar className="w-3 h-3 text-[#E31837]" />
                      {article.date}
                    </div>
                    <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-500/10">
                      <span>Lire l'article</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
