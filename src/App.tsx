import { useState } from 'react';
import { Header } from './components/Header';
import { HeroPortfolioSection } from './components/HeroPortfolioSection';
import { BioSection } from './components/BioSection';
import { AwardsSection } from './components/AwardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleOpenProjectFromHero = (projectId: string) => {
    setSelectedProjectId(projectId);
    const section = document.getElementById('projek');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <Header />
      <main>
        <HeroPortfolioSection onOpenProject={handleOpenProjectFromHero} />
        <BioSection />
        <AwardsSection />
        <ProjectsSection
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <ContactSection />
      </main>
    </div>
  );
}
