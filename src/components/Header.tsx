import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PROFILE } from '../data/portfolio';

export type NavSectionId = 'portofolio' | 'bio' | 'projek' | 'contact';

const NAV_ITEMS: Array<{ id: NavSectionId; label: string; num: string }> = [
  { id: 'portofolio', label: 'PORTOFOLIO', num: '1' },
  { id: 'bio', label: 'BIO', num: '2' },
  { id: 'projek', label: 'PROJEK', num: '3' },
  { id: 'contact', label: 'CONTACT', num: '4' },
];

export function Header() {
  const [activeId, setActiveId] = useState<NavSectionId>('portofolio');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ['portofolio', 'bio', 'awards', 'projek', 'contact'];
    const mapToNav = (id: string): NavSectionId => {
      if (id === 'awards') return 'bio';
      if (id === 'portofolio' || id === 'bio' || id === 'projek' || id === 'contact') return id;
      return 'portofolio';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(mapToNav(visible[0].target.id));
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: NavSectionId) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          href="#portofolio"
          className="brand-link"
          onClick={() => handleNavClick('portofolio')}
          aria-label="Rafi Ihsan Santoso — back to top"
        >
          <BrandMark size={28} />
          <span>{PROFILE.brandName}</span>
          <span className="brand-meta">IDN · TELKOM UNIV · 2026</span>
        </a>

        <nav className="header-nav" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              id={`nav-tab-${item.id}`}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`nav-tab ${activeId === item.id ? 'is-active' : ''}`}
              aria-current={activeId === item.id ? 'true' : undefined}
            >
              {item.label}
              <sup>{item.num}</sup>
            </a>
          ))}
        </nav>

        <button
          id="mobile-menu-toggle"
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={16} strokeWidth={1.75} /> : <Menu size={16} strokeWidth={1.75} />}
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`mobile-nav-link ${activeId === item.id ? 'is-active' : ''}`}
            >
              <span>
                {item.label}
                <sup style={{ marginLeft: 3 }}>{item.num}</sup>
              </span>
              <span>→</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
