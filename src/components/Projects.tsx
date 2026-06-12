import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HaloGradient from './HaloGradient';

const projects = [
  {
    title: "Port-au-Prince Tech Hub",
    category: "Technologie",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Création d'espaces sécurisés dotés d'une connexion internet haut débit pour permettre aux étudiants d'accéder aux ressources mondiales.",
  },
  {
    title: "Initiative Eau Propre",
    category: "Santé & Communauté",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Installation de systèmes de filtration d'eau durables dans les communautés rurales.",
  },
  {
    title: "Subventions pour l'Agro-business",
    category: "Économie",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Micro-financement de startups agricoles locales pour renforcer la sécurité alimentaire et la création d'emplois.",
  }
];

export default function Projects() {
  return (
    <div className="bg-[#FAFAFA] dark:bg-[#030712] py-16 sm:py-20 transition-colors" id="events">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="luxury-title text-3xl sm:text-4xl tracking-wide text-[#00209F] dark:text-white">
            <span className="text-[#00209F]">Programmes et</span> <span className="text-[#E31837]">Événements</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg font-light tracking-wide text-slate-500 dark:text-gray-400">
            Des actions réelles menant à un changement concret sur le terrain.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              className="group relative flex flex-col rounded-[1.5rem] sm:rounded-[2rem] bg-white dark:bg-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] active:scale-95 hover:ring-2 hover:ring-[#E31837] dark:hover:ring-[#E31837] border border-transparent dark:border-white/10 dark:hover:border-transparent transition-all duration-500 overflow-hidden transform hover:-translate-y-2 no-outline-hover bg-white/20 dark:bg-white/5 transform-gpu cursor-pointer card-glow"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Halo Glow Effect */}
              <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />
              <div className="flex-shrink-0 relative overflow-hidden h-48 sm:h-64 bg-slate-800/50">
                <img className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] transform-gpu" src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="flex-1 p-6 sm:p-10 flex flex-col justify-between relative z-10">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#002147] dark:text-blue-300 mb-2 sm:mb-4">
                    {project.category}
                  </p>
                  <div className="block mt-1 sm:mt-2 no-outline-hover">
                    <p className="text-lg sm:text-2xl font-bold text-[#00209F] dark:text-white group-hover:text-[#E31837] dark:group-hover:text-[#E31837] mb-2 sm:mb-4 tracking-wide transition-colors duration-300">
                      {project.title}
                    </p>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-20 flex justify-center">
          <Link 
            to="/trainings" 
            className="group flex items-center gap-4 px-12 py-5 rounded-full border border-black/10 dark:border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-400 hover:text-[#00209F] dark:hover:text-blue-400 hover:border-[#00209F]/30 dark:hover:border-blue-400/30 transition-all duration-300"
          >
            VOIR TOUS NOS PROGRAMMES
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
