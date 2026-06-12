import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function CallToAction() {
  const stats = [
    { value: '18K+', label: 'Bénéficiaires directs' },
    { value: '25+', label: 'Projets communautaires' },
    { value: '100%', label: 'Engagement local' },
    { value: '15+', label: 'Partenaires globaux' },
  ];

  return (
    <div className="bg-white dark:bg-[#030712] py-16 sm:py-20 transition-colors" id="engage">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-700 card-glow">
          {/* Background image */}
          <img 
            className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-[3s]" 
            src="https://i.postimg.cc/MGpFts75/remplacez-le-logo-LEAD-HAITI-202606101507-(1).jpg" 
            alt="Community collaboration" 
          />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/45 to-transparent"></div>
          
          {/* Main split-column container */}
          <div className="relative p-10 sm:p-14 lg:p-16 lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            {/* Left Column: Text & Buttons */}
            <motion.div 
              className="lg:col-span-7 text-left flex flex-col justify-center"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-sm font-medium tracking-widest uppercase text-blue-200 mb-4 block">
                ENGAGEZ-VOUS
              </span>
              <h2 className="luxury-title-left text-white text-4xl sm:text-5xl tracking-wide mb-6 drop-shadow-sm">
                Rejoignez-nous
              </h2>
              <p className="text-lg font-light tracking-wide leading-relaxed text-gray-200 mb-10 max-w-xl drop-shadow-sm">
                Prêt à faire la différence ? Que vous souhaitiez devenir bénévole, faire un don ou vous associer à nous, votre contribution crée un effet d'entraînement de changement positif à travers Haïti.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
                <Link
                  to="/team/postuler"
                  className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-sm font-medium uppercase tracking-widest text-[#00209F] hover:bg-gray-100 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
                >
                  Rejoignez-nous
                </Link>
                <Link 
                  to="/about" 
                  className="inline-flex items-center justify-center text-sm font-medium uppercase tracking-widest text-white hover:text-gray-300 transition-colors"
                >
                  En savoir plus <span aria-hidden="true" className="ml-2 font-light">&rarr;</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Glassmorphic Stats */}
            <div className="lg:col-span-5 mt-16 lg:mt-0 grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-center hover:bg-white/15 transition-all duration-500 hover:-translate-y-1 card-glow"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, delay: 0.15 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-3xl sm:text-4xl font-light text-white mb-2 block tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-light text-blue-100 tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

