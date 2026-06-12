/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AgendaPage from './pages/AgendaPage';
import AboutPage from './pages/AboutPage';
import PartnersPage from './pages/PartnersPage';
import CharterPage from './pages/CharterPage';
import TeamPage from './pages/TeamPage';
import DepartmentsPage from './pages/DepartmentsPage';
import ApplyPage from './pages/ApplyPage';
import ArticlesPage from './pages/ArticlesPage';
import PressPage from './pages/PressPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import TrainingPage from './pages/TrainingPage';
import EventsPage from './pages/EventsPage';
import ProgramApplyPage from './pages/ProgramApplyPage';
import ArchivesPage from './pages/ArchivesPage';
import EventProposalPage from './pages/EventProposalPage';
import GalleryPage from './pages/GalleryPage';
import SplashScreen from './components/SplashScreen';

export default function App() {
  return (
    <>
      <SplashScreen />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/organisation/galerie" element={<GalleryPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/charte" element={<CharterPage />} />
          <Route path="/team/equipe" element={<TeamPage />} />
          <Route path="/team/departements" element={<DepartmentsPage />} />
          <Route path="/team/postuler" element={<ApplyPage />} />
          <Route path="/media/articles" element={<ArticlesPage />} />
          <Route path="/media/presse" element={<PressPage />} />
          <Route path="/media/annonces" element={<AnnouncementsPage />} />
          <Route path="/programme/formations" element={<TrainingPage />} />
          <Route path="/programme/evenements" element={<EventsPage />} />
          <Route path="/programme/evenements/proposer" element={<EventProposalPage />} />
          <Route path="/programme/postuler" element={<ProgramApplyPage />} />
          <Route path="/programme/archives" element={<ArchivesPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
