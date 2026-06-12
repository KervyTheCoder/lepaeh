import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Quote, Newspaper, Tv, Radio } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

const pressEvents = [
  {
    id: 1,
    media: "Le Nouvelliste",
    type: "Presse Écrite",
    icon: Newspaper,
    title: "Le leadership civique au cœur de la refondation d'Haïti",
    date: "10 Juin 2026",
    description: "Un dossier exclusif sur l'impact des programmes de la LEPAEH auprès des étudiants de l'UEH.",
    link: "#",
    logo: "https://images.unsplash.com/photo-1585829365294-1184a7ecf833?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 2,
    media: "Radio Télé Métropole",
    type: "Télévision",
    icon: Tv,
    title: "Entretien avec le Dr. Jean-Pierre Louis sur l'avenir de l'éducation",
    date: "02 Juin 2026",
    description: "Discussion approfondie sur les nouveaux pôles technologiques et leur rôle dans l'économie numérique.",
    link: "#"
  },
  {
    id: 3,
    media: "TripFoumi Enfo",
    type: "Média en ligne",
    icon: Newspaper,
    title: "LEPAEH : 100 nouvelles bourses pour les lauréats du Bac",
    date: "25 Mai 2026",
    description: "Annonce officielle du programme de bourses d'excellence pour l'année académique 2026-2027.",
    link: "#"
  },
  {
    id: 4,
    media: "Radio Vision 2000",
    type: "Radio",
    icon: Radio,
    title: "Le civisme expliqué aux jeunes : L'initiative 'Citoyen Demain'",
    date: "15 Mai 2026",
    description: "Chronique bimensuelle sur les valeurs de citoyenneté portées par la LEPAEH.",
    link: "#"
  }
];

export default function PressPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* Subtle Geometric Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="fixed inset-0 z-0 opacity-0 dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32 relative z-10">
        <header className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4 italic">Echoes and Recognition</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              Lepaeh in the <span className="text-[#E31837]">Media</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Consultez notre revue de presse et découvrez comment les médias d'Haïti et d'ailleurs perçoivent nos initiatives.
            </p>
          </motion.div>
        </header>

        {/* Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-black/5 dark:bg-white/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {pressEvents.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#E31837] rounded-full -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(227,24,55,0.6)] hidden md:block" />

                {/* Content Card (Full Width Horizontal Style) */}
                <div className={`w-full md:w-[45%] group`}>
                  <div className="bg-white/70 dark:bg-white/3 backdrop-blur-xl border border-black/10 dark:border-white/5 rounded-[2rem] p-8 md:p-10 transition-all duration-500 hover:border-[#E31837]/30 hover:bg-white dark:hover:bg-white/5 relative overflow-hidden shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-none">
                    {/* Media Type Icon Floating */}
                        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                          <item.icon className="w-12 h-12 text-slate-900 dark:text-white" />
                        </div>

                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold tracking-widest uppercase text-[#E31837] bg-[#E31837]/10 px-3 py-1 rounded-full">
                          {item.type}
                        </span>
                        <time className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{item.date}</time>
                      </div>

                      <div>
                        <h3 className="text-xl md:text-2xl font-bold font-serif mb-3 tracking-wide text-slate-900 dark:text-white group-hover:text-[#E31837] transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-400 font-light leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-black/5 dark:border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden flex items-center justify-center border border-black/5 dark:border-white/10">
                            {item.logo ? <img src={item.logo} alt={item.media} className="w-full h-full object-cover" /> : <Quote className="w-3 h-3 text-slate-400 dark:text-white/40" />}
                          </div>
                          <span className="text-xs font-bold tracking-wider text-gray-300">{item.media}</span>
                        </div>
                        <a 
                          href={item.link}
                          className="group/link flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E31837] hover:text-white transition-colors"
                        >
                          Consulter <ExternalLink className="w-3 h-3 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty spacer for opposite side in desktop */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
