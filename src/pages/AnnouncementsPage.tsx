import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Info, AlertCircle, FileText, Download, Filter, Search } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

const announcements = [
  {
    id: "ADM-2026-001",
    date: "2026-06-12",
    title: "Mise à jour des procédures de décaissement",
    category: "Administration",
    status: "Information",
    priority: "low",
    tagColor: "bg-blue-500"
  },
  {
    id: "SEC-2026-014",
    date: "2026-06-10",
    title: "Alerte Sécurité : Déplacement dans la commune de Delmas",
    category: "Sécurité",
    status: "Urgent",
    priority: "high",
    tagColor: "bg-[#E31837]"
  },
  {
    id: "PRO-2026-005",
    date: "2026-06-08",
    title: "Clôture des inscriptions : Programme Été 2026",
    category: "Programmes",
    status: "Echéance",
    priority: "medium",
    tagColor: "bg-amber-500"
  },
  {
    id: "PAR-2026-003",
    date: "2026-06-05",
    title: "Signature d'accord stratégique avec l'AUF",
    category: "Partenariats",
    status: "Information",
    priority: "low",
    tagColor: "bg-blue-500"
  },
  {
    id: "COM-2026-009",
    date: "2026-06-01",
    title: "Lancement du nouveau portail institutionnel",
    category: "Communication",
    status: "Urgent",
    priority: "medium",
    tagColor: "bg-[#E31837]"
  },
];

export default function AnnouncementsPage() {
  const [selectedId, setSelectedId] = useState<string>("SEC-2026-014");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4">Portail Officiel</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              Annonces <span className="text-[#E31837]">Officielles</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Documents administratifs, alertes et notifications institutionnelles. L'espace de référence pour la transparence opérationnelle.
            </p>
          </motion.div>
        </header>

        {/* Dashboard Style Layout */}
        <div className="bg-white/70 dark:bg-white/3 backdrop-blur-xl rounded-[2.5rem] border border-black/10 dark:border-white/5 overflow-hidden shadow-2xl dark:shadow-none">
          {/* Toolbar */}
          <div className="px-8 py-6 border-b border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/50 dark:bg-transparent">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-[#E31837] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Rechercher une annonce..." 
                  className="w-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-full py-3 pl-12 pr-6 text-sm font-light text-slate-600 dark:text-gray-300 focus:border-[#E31837]/50 focus:outline-none transition-all"
                />
              </div>
              <button className="p-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-400 dark:text-gray-400 hover:text-[#E31837] dark:hover:text-white transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E31837]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Urgent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Info</span>
              </div>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#E31837] text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-red-600/20">
                <Download className="w-4 h-4" />
                Exporter PDF
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-black/5 dark:border-white/5 text-left bg-black/2 dark:bg-white/2">
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">ID Référence</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Date de Publication</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Objet de l'annonce</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Catégorie</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Statut</th>
                  <th className="px-8 py-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                {announcements.map((ann, idx) => (
                  <motion.tr 
                    key={ann.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setSelectedId(ann.id)}
                    className={`group cursor-pointer transition-all duration-300 relative ${selectedId === ann.id ? 'bg-[#E31837]/5' : 'hover:bg-slate-50 dark:hover:bg-white/3'}`}
                  >
                    <td className="px-8 py-8 font-mono text-xs text-[#E31837] font-medium tracking-widest whitespace-nowrap relative">
                      {/* Important Side Indicator */}
                      {selectedId === ann.id && (
                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#E31837] z-20" />
                      )}
                      {ann.id}
                    </td>
                    <td className="px-8 py-8 font-mono text-xs text-gray-400 whitespace-nowrap">
                      {ann.date}
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-3">
                        {ann.priority === 'high' && <AlertCircle className="w-4 h-4 text-[#E31837] shrink-0" />}
                        <span className={`text-base font-medium tracking-wide transition-colors ${selectedId === ann.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-gray-300 group-hover:text-[#E31837] dark:group-hover:text-white'}`}>
                          {ann.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{ann.category}</span>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${ann.tagColor}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedId === ann.id ? 'text-white' : 'text-gray-500'}`}>
                          {ann.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-8 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-400 dark:text-gray-400 hover:text-[#E31837] transition-colors">
                          <FileText className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-400 dark:text-gray-400 hover:text-[#E31837] transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Table Footer / Info */}
          <div className="px-8 py-6 bg-black/[0.02] dark:bg-white/2 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
            <p className="text-[10px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-widest">Affichage de 1-5 sur 42 annonces répertoriées</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Précédent</button>
              <button className="px-4 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Suivant</button>
            </div>
          </div>
        </div>

        {/* Institutional Note */}
        <div className="mt-16 bg-[#E31837]/5 dark:bg-blue-900/10 border border-[#E31837]/10 dark:border-blue-900/20 rounded-[2rem] p-8 flex items-start gap-6">
          <Info className="w-6 h-6 text-[#E31837] shrink-0 mt-1" />
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Clause de Transparence</h4>
            <p className="text-sm text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Toutes les annonces publiées sur ce portail font foi de documents officiels. Pour toute vérification d'authenticité de signature numérique, veuillez contacter le secrétariat administratif à l'adresse <span className="text-[#E31837] font-medium">admin@lepaeh.org</span>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
