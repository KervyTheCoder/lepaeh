import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  MessageSquare, 
  HeartPulse, 
  Wallet, 
  ShieldAlert, 
  Truck, 
  Users, 
  BarChart3, 
  ArrowRight,
  X,
  Target,
  ListCheck,
  TrendingUp,
  ChevronRight,
  Calendar,
  Layers,
  Zap,
  Globe
} from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';

interface Department {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: any;
  type: "governance" | "operational" | "support";
  missions: string[];
  kpis: { label: string; value: string; progress: number }[];
  style: string;
  span: string;
  halo: "navy" | "red" | "none";
}

const departments: Department[] = [
  {
    id: "ca",
    title: "Conseil d'Administration",
    shortTitle: "Haute Gouvernance",
    description: "L'instance suprême de décision, définissant la vision à long terme et garantissant la pérennité institutionnelle de l'organisation.",
    icon: Users,
    type: "governance",
    missions: [
      "Définition des orientations stratégiques quinquennales.",
      "Validation des budgets annuels et supervision éthique.",
      "Nomination des directions opérationnelles.",
      "Relations institutionnelles de haut niveau."
    ],
    kpis: [
      { label: "Vision 2030", value: "85%", progress: 85 },
      { label: "Transparence", value: "100%", progress: 100 },
      { label: "Impact Régional", value: "Prospective", progress: 60 }
    ],
    span: "lg:col-span-8",
    style: "bg-slate-900 dark:bg-white/5 border-black/10 dark:border-white/10 text-white",
    halo: "navy"
  },
  {
    id: "daf",
    title: "Direction Administrative et Financière",
    shortTitle: "Admin & Finance",
    description: "Le moteur de la rigueur opérationnelle, gérant les flux financiers et les ressources humaines avec une transparence absolue.",
    icon: Wallet,
    type: "support",
    missions: [
      "Gestion comptable et audit interne permanent.",
      "Pilotage des ressources humaines et recrutement.",
      "Optimisation des coûts de fonctionnement.",
      "Reporting financier aux partenaires internationaux."
    ],
    kpis: [
      { label: "Optimisation", value: "92%", progress: 92 },
      { label: "Digitalisation", value: "70%", progress: 70 }
    ],
    span: "lg:col-span-4",
    style: "bg-white dark:bg-slate-900 border-black/5 dark:border-white/5 text-slate-900 dark:text-white",
    halo: "none"
  },
  {
    id: "jur",
    title: "Département Juridique",
    shortTitle: "Pôle Légal",
    description: "Gardien de la conformité et protecteur des intérêts légaux de la LEPAEH et de ses bénéficiaires.",
    icon: Scale,
    type: "support",
    missions: [
      "Rédaction et revue des protocoles d'accord.",
      "Veille réglementaire et conformité fiscale.",
      "Conseil juridique opérationnel terrain.",
      "Médiation et protection de la propriété intellectuelle."
    ],
    kpis: [
      { label: "Conformité", value: "100%", progress: 100 },
      { label: "Accords Actifs", value: "24", progress: 75 }
    ],
    span: "lg:col-span-4",
    style: "bg-white dark:bg-slate-900 border-black/5 dark:border-white/5 text-slate-900 dark:text-white",
    halo: "none"
  },
  {
    id: "comm",
    title: "Direction de Communication",
    shortTitle: "Communication",
    description: "Cœur narratif de l'organisation, portant le message de la LEPAEH aux échelles nationale et internationale.",
    icon: MessageSquare,
    type: "operational",
    missions: [
      "Stratégie de marque et brandbook global.",
      "Production de contenus audiovisuels d'impact.",
      "Relations presse et gestion de réputation.",
      "Organisation des grands sommets institutionnels."
    ],
    kpis: [
      { label: "Audience", value: "1M+", progress: 80 },
      { label: "Engagement", value: "25%", progress: 65 }
    ],
    span: "lg:col-span-4 lg:row-span-2",
    style: "bg-white dark:bg-white/5 border-black/5 dark:border-white/10 text-slate-900 dark:text-white",
    halo: "red"
  },
  {
    id: "mkt",
    title: "Direction Marketing",
    shortTitle: "Marketing & Growth",
    description: "Accélérateur de croissance, dédié à la mobilisation de fonds et aux partenariats stratégiques durables.",
    icon: BarChart3,
    type: "operational",
    missions: [
      "Levée de fonds et fundraising international.",
      "Développement de partenariats entreprise-ONG.",
      "Marketing social et campagnes de sensibilisation.",
      "Analyse de données et mesure de performance."
    ],
    kpis: [
      { label: "Fonds Levés", value: "Obj. atteint", progress: 95 },
      { label: "Partenaires", value: "45", progress: 85 }
    ],
    span: "lg:col-span-4 lg:row-span-2",
    style: "bg-white dark:bg-white/5 border-black/5 dark:border-white/10 text-slate-900 dark:text-white",
    halo: "red"
  },
  {
    id: "sante",
    title: "Direction de la Santé et du Bien-être",
    shortTitle: "Pôle Santé",
    description: "Pôle d'innovation sociale concentré sur l'équilibre physique et mental des communautés haïtiennes.",
    icon: HeartPulse,
    type: "operational",
    missions: [
      "Supervision des cliniques mobiles éducatives.",
      "Programmes de nutrition scolaire.",
      "Support psychologique aux étudiants vulnérables.",
      "Formation en hygiène et prévention communautaire."
    ],
    kpis: [
      { label: "Bénéficiaires", value: "15k", progress: 75 },
      { label: "Portée", value: "5 Dépts", progress: 50 }
    ],
    span: "lg:col-span-4",
    style: "bg-white dark:bg-slate-900 border-black/5 dark:border-white/5 text-slate-900 dark:text-white",
    halo: "none"
  },
  {
    id: "log",
    title: "Direction Logistique",
    shortTitle: "Opérations Logistiques",
    description: "Le bras armé de l'organisation sur le terrain, assurant la rapidité de déploiement et la fluidité des flux matériel.",
    icon: Truck,
    type: "operational",
    missions: [
      "Gestion de la flotte et chaîne d'approvisionnement.",
      "Sécurité des convois humanitaires et éducatifs.",
      "Optimisation des entrepôts régionaux.",
      "Maintenance des infrastructures de formation."
    ],
    kpis: [
      { label: "Rapidité", value: "24h", progress: 90 },
      { label: "Stock", value: "98%", progress: 98 }
    ],
    span: "lg:col-span-4",
    style: "bg-white dark:bg-slate-900 border-black/5 dark:border-white/5 text-slate-900 dark:text-white",
    halo: "none"
  },
  {
    id: "disc",
    title: "Comité Disciplinaire",
    shortTitle: "Éthique & Discipline",
    description: "Garant de l'intégrité morale, veillant à ce que chaque acte soit conforme aux valeurs suprêmes de l'organisation.",
    icon: ShieldAlert,
    type: "support",
    missions: [
      "Application de la charte éthique LEPAEH.",
      "Traitement des doléances et litiges internes.",
      "Conseil de médiation institutionnelle.",
      "Audits comportementaux et professionnels."
    ],
    kpis: [
      { label: "Résolution", value: "100%", progress: 100 },
      { label: "Formation", value: "80%", progress: 80 }
    ],
    span: "lg:col-span-4",
    style: "bg-white dark:bg-slate-900 border-black/5 dark:border-white/5 text-slate-900 dark:text-white",
    halo: "none"
  }
];

export default function DepartmentsPage() {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white overflow-x-hidden transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* 1. Hero Section 'Structure de Force' */}
      <header className="relative pt-48 pb-32 px-6 overflow-hidden bg-white dark:bg-[#030712]">
        {/* Background Texture Logic */}
        <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05]" 
             style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        <div className="absolute inset-0 z-0">
          <HaloGradient color="red" className="top-1/4 -right-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-40" />
          <HaloGradient color="navy" className="bottom-1/4 -left-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-black tracking-[0.6em] text-[#E31837] uppercase block mb-10">
              ARCHITECTURE INSTITUTIONNELLE
            </span>
            <h1 className="text-5xl lg:text-9xl font-bold font-serif mb-12 tracking-tighter leading-none text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-[#00209F]">L'Ingénierie de</span> <br />
              <span className="text-[#E31837]">l'Organisation</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 max-w-4xl mx-auto font-light leading-relaxed">
              Une structure à 8 pôles synergiques conçue pour transformer la vision stratégique en impact social concret. Une rigueur organisationnelle au service d'Haïti.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. Layout 'Bento Grid' */}
      <main className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 auto-rows-min">
          {departments.map((dept, idx) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.8 }}
              onClick={() => setSelectedDept(dept)}
              className={`${dept.span} group relative cursor-pointer overflow-hidden rounded-[3rem] p-10 lg:p-12 transition-all duration-700 hover:shadow-2xl dark:hover:shadow-none border ${dept.style} shadow-sm dark:shadow-none flex flex-col justify-between min-h-[350px] card-glow`}
            >
              {/* Halos for specific depts */}
              {dept.halo !== "none" && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] -z-10 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity duration-1000">
                  <HaloGradient color={dept.halo} className="w-full h-full" />
                </div>
              )}

              {/* Top Section */}
              <div className="relative z-10 w-full flex justify-between items-start">
                <div className={`p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 group-hover:scale-110 group-hover:bg-[#E31837] group-hover:text-white transition-all duration-500`}>
                  <dept.icon className="w-8 h-8" strokeWidth={1} />
                </div>
                <div className="flex gap-2">
                  <span className={`text-[8px] font-black tracking-widest px-3 py-1 rounded-full uppercase border ${dept.type === 'governance' ? 'border-[#E31837] text-[#E31837]' : 'border-slate-400 text-slate-400 opacity-60'}`}>
                    {dept.type}
                  </span>
                </div>
              </div>

              {/* Middle Section */}
              <div className="relative z-10 mt-12 mb-8">
                <h3 className="text-3xl lg:text-4xl font-bold font-serif mb-4 tracking-tight leading-tight group-hover:translate-x-2 transition-transform duration-500">
                  {dept.title}
                </h3>
                <p className="text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed max-w-lg">
                  {dept.description}
                </p>
              </div>

              {/* Bottom Section - Progress Peek or CTA */}
              <div className="relative z-10 border-t border-black/5 dark:border-white/5 pt-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {dept.kpis.slice(0, 2).map((kpi) => (
                    <div key={kpi.label} className="hidden sm:block">
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">{kpi.label}</p>
                      <p className="text-lg font-bold font-serif text-[#E31837]">{kpi.value}</p>
                    </div>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#E31837] group-hover:translate-x-2 transition-transform">
                  Détails <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* 3. Detail Drawer (Sliding Panel) */}
      <AnimatePresence>
        {selectedDept && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDept(null)}
              className="fixed inset-0 bg-[#030712]/60 backdrop-blur-md z-[100] cursor-pointer"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full lg:w-[700px] bg-white dark:bg-[#030712] z-[101] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)] overflow-y-auto"
            >
              {/* Header */}
              <div className="p-10 lg:p-16 border-b border-black/5 dark:border-white/5 relative bg-slate-50 dark:bg-white/2">
                <button 
                  onClick={() => setSelectedDept(null)}
                  className="absolute top-10 right-10 p-4 rounded-full bg-black/5 dark:bg-white/5 hover:bg-[#E31837] hover:text-white transition-all group"
                >
                  <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                </button>
                <div className="flex items-center gap-6 mb-10">
                   <div className="p-5 rounded-3xl bg-[#E31837]/10 text-[#E31837]">
                     <selectedDept.icon className="w-10 h-10" strokeWidth={1} />
                   </div>
                   <div>
                     <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase block mb-2">
                       {selectedDept.type}
                     </span>
                     <h2 className="text-4xl lg:text-5xl font-bold font-serif tracking-tight text-slate-900 dark:text-white">
                       {selectedDept.title}
                     </h2>
                   </div>
                </div>
                <p className="text-xl text-slate-500 dark:text-gray-400 font-light leading-relaxed italic">
                  "{selectedDept.description}"
                </p>
              </div>

              {/* Missions & Strategy */}
              <div className="p-10 lg:p-16 space-y-16">
                 {/* Missions Section */}
                 <section className="space-y-8">
                   <h3 className="text-xs font-black tracking-[0.5em] text-slate-400 uppercase flex items-center gap-4">
                     MISSIONS & AXES STRATÉGIQUES
                     <div className="h-px flex-1 bg-black/5 dark:bg-white/10" />
                   </h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {selectedDept.missions.map((mission, i) => (
                       <div key={i} className="p-6 rounded-2xl bg-[#f8fafc] dark:bg-white/5 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/30 transition-all card-glow">
                         <div className="flex gap-4">
                            <div className="mt-1 h-6 w-6 rounded-full bg-white dark:bg-[#030712] border border-[#E31837] text-[#E31837] flex items-center justify-center text-[10px] font-bold">
                              {i + 1}
                            </div>
                            <p className="text-sm font-light text-slate-600 dark:text-gray-300 leading-relaxed">
                              {mission}
                            </p>
                         </div>
                       </div>
                     ))}
                   </div>
                 </section>

                 {/* KPIs & Advanced Progress bars */}
                 <section className="space-y-8">
                   <h3 className="text-xs font-black tracking-[0.5em] text-slate-400 uppercase flex items-center gap-4">
                     INDICATEURS DE PERFORMANCE (KPI)
                     <div className="h-px flex-1 bg-black/5 dark:bg-white/10" />
                   </h3>
                   <div className="space-y-10">
                     {selectedDept.kpis.map((kpi) => (
                       <div key={kpi.label} className="space-y-4">
                         <div className="flex justify-between items-end">
                            <div>
                               <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">{kpi.label}</p>
                               <p className="text-xs text-slate-400 font-light italic">Objectif trimestriel Q3-2026</p>
                            </div>
                            <span className="text-2xl font-bold font-serif text-[#E31837]">{kpi.value}</span>
                         </div>
                         <div className="h-3 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${kpi.progress}%` }}
                             transition={{ duration: 1, delay: 0.2 }}
                             className={`h-full rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837]`}
                           />
                         </div>
                       </div>
                     ))}
                   </div>
                 </section>

                 {/* Footer of Drawer */}
                 <div className="pt-12 border-t border-black/5 dark:border-white/10">
                   <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white flex flex-col md:flex-row items-center gap-10 card-glow">
                      <div className="flex-1">
                        <h4 className="text-xl font-bold font-serif mb-2">Collaboration Inter-pôles</h4>
                        <p className="text-xs text-slate-400 font-light mb-6">Chaque pôle de la LEPAEH opère en synergie totale avec le Conseil d'Administration pour une gouvernance agile.</p>
                        <button className="text-[10px] font-black uppercase tracking-widest px-8 py-4 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl hover:scale-105 transition-transform shadow-lg shadow-red-900/20">
                          Contacter ce pôle
                        </button>
                      </div>
                      <div className="h-32 w-32 border border-white/10 rounded-full flex items-center justify-center relative">
                         <Globe className="w-12 h-12 text-white/50 animate-pulse" strokeWidth={1} />
                         <div className="absolute inset-0 border border-[#E31837] rounded-full scale-125 opacity-20 animate-ping" />
                      </div>
                   </div>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

