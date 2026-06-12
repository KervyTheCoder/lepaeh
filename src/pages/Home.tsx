import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Impact from '../components/Impact';
import About from '../components/About';
import Programs from '../components/Programs';
import Projects from '../components/Projects';
import MediaCoverage from '../components/MediaCoverage';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import CallToAction from '../components/CallToAction';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] transition-colors">
      <Navbar />
      <main>
        <Hero />
        <Impact />
        <About />
        <Programs />
        <Projects />
        <MediaCoverage />
        <Testimonials />
        <Partners />
        <CallToAction />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
