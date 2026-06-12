import React, { useState } from 'react';
import { Menu, X, Calendar, ChevronDown, ArrowRight, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/ThemeContext';
import useLocalStorage from '../hooks/useLocalStorage';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDarkMode = theme === 'dark';
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useLocalStorage<string | null>('nav_mobile_submenu', null);

  const handleToggle = (menuName: string) => {
    setOpenSubmenu(openSubmenu === menuName ? null : menuName);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-[#030712]/90 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:border-white/10' : 'bg-transparent border-transparent'}`}>
      <div className="w-full mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex justify-between h-28 items-center xl:h-32 relative">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="no-outline-hover">
              <img
                className="h-20 w-auto object-contain xl:h-24"
                src="https://i.postimg.cc/9fhn58tK/447983.png"
                alt="Lead Haiti Logo"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:items-center xl:space-x-4">
            {/* Home link */}
            <a
              href="/"
              className="text-gray-800 dark:text-gray-200 hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors no-outline-hover relative"
            >
              Accueil
            </a>

            {/* Organisation Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:group-hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Organisation</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/about"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  À propos
                </Link>
                <Link
                  to="/organisation/galerie"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Gallerie
                </Link>
                <Link
                  to="/partners"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos partenaires
                </Link>
                <Link
                  to="/charte"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Charte et règlement
                </Link>
              </div>
            </div>

            {/* Team Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:group-hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Team</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/team/equipe"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Équipe
                </Link>
                <Link
                  to="/team/departements"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Départements
                </Link>
                <Link
                  to="/team/postuler"
                  className="block px-4 py-3 rounded-xl text-sm font-bold text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-all duration-200 no-outline-hover text-left flex items-center justify-between group/item"
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/item:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Media Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Média</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/media/articles"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos articles
                </Link>
                <Link
                  to="/media/presse"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Lepaeh in the media
                </Link>
                <Link
                  to="/media/annonces"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Annonce officielle
                </Link>
              </div>
            </div>

            {/* Programs Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Programmes</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/programme/formations"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos formations
                </Link>
                <Link
                  to="/programme/evenements"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Événements
                </Link>
                <Link
                  to="/programme/archives"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Archives
                </Link>
                <Link
                  to="/programme/postuler"
                  className="block px-4 py-3 rounded-xl text-sm font-bold font-lato text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-all duration-200 no-outline-hover text-left flex items-center justify-between group/item"
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/item:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Button & Calendar */}
          <div className="hidden xl:flex xl:items-center xl:justify-end gap-3 2xl:gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 text-gray-800 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#E31837] hover:ring-2 hover:ring-[#E31837] group no-outline-hover"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? (
                <Moon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              ) : (
                <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              )}
            </button>
            <Link
              to="/agenda"
              className="p-3 text-gray-800 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#E31837] hover:ring-2 hover:ring-[#E31837] group no-outline-hover"
              aria-label="View Calendar"
            >
              <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00209F] to-[#E31837] transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00209F] hover:scale-105 hover:opacity-95 hover:ring-2 hover:ring-offset-2 hover:ring-[#E31837]"
            >
              CONTACT
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-900 hover:ring-2 hover:ring-[#E31837]"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-8 w-8" aria-hidden="true" />
              ) : (
                <Menu className="block h-8 w-8" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white dark:bg-[#030712] border-t border-gray-100 dark:border-white/10 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a
              href="/"
              className="block px-3 py-4 rounded-md text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-50 dark:border-white/5 no-outline-hover"
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </a>

            {/* Organisation Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('organisation')}
                className="w-full flex justify-between items-center px-3 py-4 text-left text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Organisation</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openSubmenu === 'organisation' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'organisation' ? 'max-h-[350px] opacity-100 pb-4 pt-1 px-4 space-y-1' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/about" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  À Propos
                </Link>
                <Link 
                  to="/organisation/galerie" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Gallerie
                </Link>
                <Link 
                  to="/partners" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Nos Partenaires
                </Link>
                <Link 
                  to="/charte" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Chartes et règlements
                </Link>
              </div>
            </div>

            {/* Team Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('team')}
                className="w-full flex justify-between items-center px-3 py-4 text-left text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Team</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openSubmenu === 'team' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'team' ? 'max-h-60 opacity-100 pb-4 pt-1 px-4 space-y-1' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/team/equipe" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Équipe
                </Link>
                <Link 
                  to="/team/departements" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Départements
                </Link>
                <Link 
                  to="/team/postuler" 
                  className="block px-4 py-3 text-sm font-bold text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 rounded-xl no-outline-hover flex items-center justify-between"
                  onClick={() => setIsOpen(false)}
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Media Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('media')}
                className="w-full flex justify-between items-center px-3 py-4 text-left text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Média</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openSubmenu === 'media' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'media' ? 'max-h-60 opacity-100 pb-4 pt-1 px-4 space-y-1' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/media/articles" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Nos articles
                </Link>
                <Link 
                  to="/media/presse" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Lepaeh in the media
                </Link>
                <Link 
                  to="/media/annonces" 
                  className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Annonce officielle
                </Link>
              </div>
            </div>
            
            {/* Programs Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('programs')}
                className="w-full flex justify-between items-center px-3 py-4 text-left text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Programmes</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openSubmenu === 'programs' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'programs' ? 'max-h-60 opacity-100 pb-4 pt-1 px-4 space-y-1' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/programme/formations" 
                  className="block px-4 py-3 text-sm font-semibold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Nos formations
                </Link>
                <Link 
                  to="/programme/evenements" 
                  className="block px-4 py-3 text-sm font-semibold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Événements
                </Link>
                <Link 
                  to="/programme/archives" 
                  className="block px-4 py-3 text-sm font-semibold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Archives
                </Link>
                <Link 
                  to="/programme/postuler" 
                  className="block px-4 py-3 text-sm font-bold font-lato text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 rounded-xl no-outline-hover flex items-center justify-between"
                  onClick={() => setIsOpen(false)}
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <Link
              to="/agenda"
              className="w-full text-left flex items-center gap-3 px-3 py-4 rounded-md text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-50 dark:border-white/5 hover:ring-2 hover:ring-[#E31837] transition-colors no-outline-hover"
              onClick={() => setIsOpen(false)}
            >
              <Calendar className="w-5 h-5" />
              Calendrier des Événements
            </Link>

            <button
              onClick={() => {
                toggleTheme();
                setIsOpen(false);
              }}
              className="w-full text-left flex items-center gap-3 px-3 py-4 rounded-md text-base font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-50 dark:border-white/5 hover:ring-2 hover:ring-[#E31837] transition-colors no-outline-hover group"
            >
              {isDarkMode ? (
                <Moon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              ) : (
                <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              )}
              {isDarkMode ? 'Mode Clair' : 'Mode Sombre'}
            </button>
            
            <a
              href="#contact"
              className="mt-6 block w-full text-center px-5 py-4 border border-transparent text-base font-bold uppercase tracking-wider rounded-md text-white bg-gradient-to-r from-[#00209F] to-[#E31837] shadow-sm items-center hover:scale-105 transition-all hover:ring-2 hover:ring-[#E31837]"
              onClick={() => setIsOpen(false)}
            >
              CONTACT
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
