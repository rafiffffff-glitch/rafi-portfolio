import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroPortfolioSection } from './components/HeroPortfolioSection';
import { BioSection } from './components/BioSection';
import { AwardsSection } from './components/AwardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { getPortfolioContent, type Lang } from './data/portfolio';

const STORAGE_KEY = 'rafi-portfolio-lang';

function readInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in private browsing modes
  }
  return 'id';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
    const content = getPortfolioContent(lang);
    document.documentElement.lang = lang;
    document.title = content.ui.pageTitle;
  }, [lang]);

  const handleOpenProjectFromHero = (projectId: string) => {
    setSelectedProjectId(projectId);
    const section = document.getElementById('projek');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <Header lang={lang} onChangeLang={setLang} />
      <main>
        <HeroPortfolioSection lang={lang} onOpenProject={handleOpenProjectFromHero} />
        <BioSection lang={lang} />
        <AwardsSection lang={lang} />
        <ProjectsSection
          lang={lang}
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <ContactSection lang={lang} />
      </main>
    </div>
  );
}
