import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={isScrolled ? 'scrolled' : ''} style={isScrolled ? { padding: '0' } : {}}>
      <div className="container header-inner">
        <img src="/assets/logo_dark_sf_branco.png" alt="Bank Construtora" className="logo" />

        <button 
          className="mobile-menu-btn" 
          aria-label="Abrir menu" 
          aria-expanded={isMobileMenuOpen}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav id="main-nav" className={isMobileMenuOpen ? 'active' : ''}>
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Início</a>
          <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a>
          <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)}>Sobre</a>
          <a href="#contato" onClick={() => setIsMobileMenuOpen(false)}>Contato</a>
        </nav>
      </div>
    </header>
  );
}
