import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { X, Calendar, MapPin, Users, Presentation, Focus } from 'lucide-react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';

const CATEGORIES = ['Toutes', 'Événements', 'Terrain', 'Conférences'];

const GALLERY_DATA = [
  {
    id: 1,
    title: "Inauguration de l'incubateur",
    date: "12 Mai 2026",
    category: "Événements",
    icon: Presentation,
    description: "L'ouverture de notre nouvel espace d'innovation a marqué un tournant majeur pour la communauté estudiantine, offrant des ressources sans précédent pour les jeunes entrepreneurs haïtiens. Cet espace servira de pépinière pour plus de 50 projets annuellement.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=2000",
    size: "horizontal", // span 2 cols
    speed: 0.8
  },
  {
    id: 2,
    title: "Mission Humanitaire Sud",
    date: "24 Août 2025",
    category: "Terrain",
    icon: MapPin,
    description: "Une équipe de 50 bénévoles déployée pour la réhabilitation des infrastructures scolaires dans les régions affectées, touchant directement plus de 2000 élèves. Une preuve tangible de notre philosophie d'action rapide.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
    size: "vertical", // span 2 rows
    speed: 1.2
  },
  {
    id: 3,
    title: "Sommet de la Citoyenneté",
    date: "15 Novembre 2025",
    category: "Conférences",
    icon: Users,
    description: "Rassemblement annuel réunissant les leaders de demain pour des échanges cruciaux sur l'avenir civique et économique d'Haïti. Plus de 300 participants ont façonné les chartes de demain.",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=1200",
    size: "square",
    speed: 1.0
  },
  {
    id: 4,
    title: "Clinique Mobile Nord",
    date: "02 Février 2026",
    category: "Terrain",
    icon: Focus,
    description: "Apporter des soins de santé essentiels et des programmes de prévention dans les zones rurales isolées, incarnant nos valeurs d'engagement concret et direct.",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ce122?auto=format&fit=crop&q=80&w=1200",
    size: "horizontal",
    speed: 0.9
  },
  {
    id: 5,
    title: "Gala de Levée de Fonds",
    date: "10 Décembre 2025",
    category: "Événements",
    icon: Users,
    description: "Une soirée institutionnelle prestigieuse ayant permis de financer 50 nouvelles bourses d'excellence pour l'année académique à venir. Un moment de communion et de philanthropie.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
    size: "vertical",
    speed: 1.15
  },
  {
    id: 6,
    title: "Forum Panafricain",
    date: "18 Janvier 2026",
    category: "Conférences",
    icon: Presentation,
    description: "Participation de la délégation LEPAEH aux discussions internationales sur la croissance et l'innovation dans les pays émergents. Un rayonnement au-delà de nos frontières.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
    size: "square",
    speed: 0.95
  },
  {
    id: 7,
    title: "Cérémonie de Remise",
    date: "30 Juin 2025",
    category: "Événements",
    icon: Focus,
    description: "Célébration solennelle de l'excellence académique de nos bénéficiaires, prêts à assumer leur rôle de leaders au sein de la société éducative et au-delà.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200",
    size: "horizontal",
    speed: 1.05
  }
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('Toutes');
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_DATA[0] | null>(null);

  const { scrollYProgress } = useScroll();

  const filteredData = GALLERY_DATA.filter(item => 
    activeFilter === 'Toutes' ? true : item.category === activeFilter
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#010409] pt-32 pb-24 transition-colors duration-500 overflow-hidden">
      <SecondaryNav />
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#00209F]/5 dark:bg-[#00209F]/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-[#E31837]/5 dark:bg-[#E31837]/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full mb-16">
        <header className="mb-16">
          <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">PORTFOLIO VISUEL</span>
          <h1 className="text-4xl sm:text-7xl font-bold font-serif tracking-tight text-[#00209F] leading-[1.1]">
            Gallerie <span className="text-[#E31837]">Cinématiques</span>
          </h1>
          <p className="mt-6 text-lg text-slate-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            Une exploration visuelle de l'impact LEPAEH sur le terrain. Nos actions historiques capturées, illustrant l'engagement et l'excellence.
          </p>
        </header>

        {/* Minimalist Filters */}
        <div className="flex flex-wrap items-center gap-4 border-b border-[#00209F]/10 dark:border-white/10 pb-6 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`relative px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
                activeFilter === category 
                  ? 'text-[#E31837]' 
                  : 'text-slate-500 hover:text-[#00209F] dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              {category}
              {activeFilter === category && (
                <motion.div 
                  layoutId="activeGalleryFilter"
                  className="absolute bottom-[-25px] left-0 right-0 h-[2px] bg-[#E31837]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Cinematic Masonry Layout */}
      <div className="max-w-[1400px] mx-auto px-6 w-full">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] sm:auto-rows-[300px] gap-6 sm:gap-8 grid-flow-dense"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <GalleryItem 
                key={item.id} 
                item={item} 
                onClick={() => setSelectedImage(item)} 
                scrollYProgress={scrollYProgress}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Immersive Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 lg:p-16 backdrop-blur-3xl bg-black/80"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-white transition-colors p-2 z-50 bg-black/20 rounded-full"
            >
              <X className="w-8 h-8" strokeWidth={1.5} />
            </button>

            <motion.div
              layoutId={`gallery-item-${selectedImage.id}`}
              className="w-full max-w-[1400px] h-full max-h-[90vh] bg-[#010409]/90 border border-[#00209F]/30 rounded-2xl sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_0_100px_rgba(0,32,159,0.3)] relative"
            >
              {/* Image Section */}
              <div className="w-full lg:w-[65%] h-[40vh] sm:h-[50vh] lg:h-full relative overflow-hidden bg-black flex items-center justify-center">
                 <img 
                   src={selectedImage.image} 
                   alt={selectedImage.title}
                   className="w-full h-full object-cover sm:object-contain lg:object-cover border-r border-[#00209F]/20"
                 />
                 {/* Vignette Overlay for cinematic feel */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* Editorial Legend Section */}
              <div className="w-full lg:w-[35%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-gradient-to-b from-[#010409] to-[#040A1A]">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 text-[#E31837] text-[10px] font-black tracking-widest uppercase mb-8 w-fit border border-[#E31837]/20">
                  <selectedImage.icon className="w-3.5 h-3.5" />
                  {selectedImage.category}
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight leading-[1.1] mb-6">
                  {selectedImage.title}
                </h2>
                
                <div className="flex items-center gap-2 text-slate-400 mb-10">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-widest uppercase">{selectedImage.date}</span>
                </div>

                <div className="w-12 h-[1px] bg-[#00209F] mb-10" />

                <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed font-lato">
                  {selectedImage.description}
                </p>

                {/* Decorative Elements */}
                <div className="mt-auto pt-16 hidden lg:block">
                  <div className="flex items-center gap-4 opacity-30">
                    <span className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-[10px]">LH</span>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-white font-bold">Archives LEPAEH</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Separate component to handle individual transform hooks robustly
function GalleryItem({ item, onClick, scrollYProgress }: { item: any, onClick: () => void, scrollYProgress: any, key?: React.Key }) {
  // Translate Y based on speed for light parallax
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * item.speed]);

  const spanClass = 
    item.size === 'horizontal' ? 'col-span-1 md:col-span-2 row-span-1' :
    item.size === 'vertical' ? 'col-span-1 sm:row-span-2' : 
    'col-span-1 row-span-1';

  return (
    <motion.div
      layout
      layoutId={`gallery-item-${item.id}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group cursor-pointer rounded-xl overflow-hidden border border-[#00209F]/20 dark:border-[#00209F]/50 shadow-sm dark:shadow-none ${spanClass}`}
      onClick={onClick}
      style={{ y }}
    >
      {/* Signature Glow Effect behind image (visible on hover) */}
       <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/60 via-[#E31837]/30 to-transparent opacity-0 group-hover:opacity-100 blur-[60px] transition-opacity duration-700 z-0 pointer-events-none mix-blend-screen" />

      {/* Image container */}
      <div className="w-full h-full relative z-10 overflow-hidden bg-black">
        <img 
          src={item.image} 
          alt={item.title}
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 filter grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-110"
        />
        
        {/* Hover Text Info Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010409]/90 relative via-[#010409]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pb-10 px-8 flex flex-col justify-end">
          <span className="text-[10px] font-black tracking-widest text-[#E31837] uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             {item.date}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-serif text-white leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
            {item.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}
