import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AcademiesHubPage } from './pages/AcademiesHubPage';
import { HistoryPage } from './pages/HistoryPage';
import { HistoryDetailPage } from './pages/HistoryDetailPage';
import { GamesPage } from './pages/GamesPage';
import { GameDetailPage } from './pages/GameDetailPage';
import { CreatorsPage } from './pages/CreatorsPage';
import { CreatorDetailPage } from './pages/CreatorDetailPage';
import { GenresPage } from './pages/GenresPage';
import { GenreDetailPage } from './pages/GenreDetailPage';
import { DesignArtPage } from './pages/DesignArtPage';
import { DesignArtDetailPage } from './pages/DesignArtDetailPage';
import { HardwarePage } from './pages/HardwarePage';
import { HardwareDetailPage } from './pages/HardwareDetailPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { IndustryPage } from './pages/IndustryPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { VideosPage } from './pages/VideosPage';
import { SearchPage } from './pages/SearchPage';
import { StudyPage } from './pages/StudyPage';

export const App: React.FC = () => {
  return (
    <LearningProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/academies" element={<AcademiesHubPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/history/:id" element={<HistoryDetailPage />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/games/:id" element={<GameDetailPage />} />
            <Route path="/creators" element={<CreatorsPage />} />
            <Route path="/creators/:id" element={<CreatorDetailPage />} />
            <Route path="/genres" element={<GenresPage />} />
            <Route path="/genres/:id" element={<GenreDetailPage />} />
            <Route path="/design-art" element={<DesignArtPage />} />
            <Route path="/design-art/:id" element={<DesignArtDetailPage />} />
            <Route path="/hardware" element={<HardwarePage />} />
            <Route path="/hardware/:id" element={<HardwareDetailPage />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/companies/:id" element={<CompanyDetailPage />} />
            <Route path="/industry" element={<IndustryPage />} />
            <Route path="/industry/:id" element={<IndustryDetailPage />} />
            <Route path="/cases" element={<CaseStudiesPage />} />
            <Route path="/cases/:id" element={<CaseStudyDetailPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/study" element={<StudyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </LearningProvider>
  );
};

export default App;
