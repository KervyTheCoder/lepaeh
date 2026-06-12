import React, { useState, useEffect } from 'react';
import { Quote, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    id: 1,
    quote: "Nous sommes dédiés à les aider à développer et affiner ces compétences. À travers nos programmes et services, nous nous efforçons de donner aux jeunes les moyens de réaliser leur plein potentiel et de devenir des leaders confiants dans leurs communautés. Les progrès que nous avons constatés sont absolument inspirants, et nous sommes déterminés à poursuivre ce travail essentiel pour les années à venir.",
    author: "Dr. James",
    role: "Directeur Général",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    quote: "Lead Haïti a transformé mon approche face aux défis locaux. La formation en leadership m'a donné la confiance nécessaire pour lancer ma propre entreprise sociale, ayant un impact direct sur la vie de dizaines de familles de ma ville natale.",
    author: "Jean-Pierre Michel",
    role: "ÉTUDIANT & ENTREPRENEUR",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    quote: "Grâce à leur programme de soutien à l'éducation, notre école communautaire a reçu des fournitures essentielles. Les enfants sont plus engagés que jamais, et nous avons enfin les ressources pour offrir une éducation véritablement moderne.",
    author: "Marie Claire",
    role: "Enseignant Communautaire",
    image: "" // No image for testing fallback
  },
  {
    id: 4,
    quote: "En tant que partenaire technologique, j'ai vu LEAD Haïti intégrer des solutions numériques pour le suivi académique. Leur capacité d'adaptation et leur vision à long terme pour la jeunesse haïtienne sont sans précédent.",
    author: "Pierre Michel",
    role: "Partenaire Technologique",
    image: ""
  }
];

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-[#030712] py-12 sm:py-16 overflow-hidden transition-colors">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="luxury-title text-3xl sm:text-4xl tracking-wide mb-8 text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#00209F] dark:text-[#00209F]">Témoignages</span> <span className="text-[#E31837]">de nos membres</span>
          </motion.h2>
          
          <motion.div 
            className="relative min-h-[380px] sm:min-h-[300px]"
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Quote className="text-gray-50 dark:text-gray-800 opacity-50 dark:opacity-20 h-32 w-32 absolute top-0 left-1/2 -translate-x-1/2 -z-10" fill="currentColor" />
            
            <div className="relative z-10 w-full pt-8 h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  {testimonials[currentIndex].image ? (
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].author} 
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover mb-6 border-4 border-white dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-none transform-gpu"
                    />
                  ) : (
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-6 border-[1px] border-white/20 shadow-xl bg-gradient-to-br from-[#002147] via-[#E31837] to-[#002147] flex items-center justify-center animate-glow-pulse relative overflow-hidden group/avatar transform-gpu">
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500" />
                      <span className="text-2xl sm:text-3xl font-bold font-serif text-white/90 drop-shadow-md select-none tracking-tighter">
                        {getInitials(testimonials[currentIndex].author)}
                      </span>
                    </div>
                  )}
                  <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-300 leading-relaxed font-light mb-6 max-w-3xl italic">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  <div>
                    <h4 className="text-lg font-bold text-[#002147] dark:text-white tracking-wide">{testimonials[currentIndex].author}</h4>
                    <p className="text-sm text-slate-500 dark:text-gray-400 uppercase tracking-widest mt-1">{testimonials[currentIndex].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 mt-8 pb-4">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    idx === currentIndex ? 'bg-[#E31837] w-10' : 'bg-gray-200 dark:bg-white/10 hover:bg-gray-400 dark:hover:bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
