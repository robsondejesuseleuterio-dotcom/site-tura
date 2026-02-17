
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Projetos', href: '#projetos' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* <div className="bg-amber-600 text-white p-2 font-bold text-xl rounded">T</div> */}
          <div className="flex flex-col">
            <span className={`text-3xl font-serif font-black tracking-tighter leading-none drop-shadow-md ${isScrolled ? 'text-amber-600' : 'text-amber-500'}`}>
              TURA
            </span>
            <span className={`text-[0.6rem] font-bold uppercase tracking-[0.2em] drop-shadow-md ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
              CONSTRUTORA E EMPREENDIMENTOS
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-widest hover:text-amber-600 transition-colors ${isScrolled ? 'text-neutral-700' : 'text-white'
                }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/5511989058161?text=Ol%C3%A1%2C%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.%20EStou%20falando%20como%20Junior%20Tura%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-amber-600/20"
          >
            Falar com Especialista
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-neutral-900' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-neutral-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/5511989058161?text=Ol%C3%A1%2C%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.%20EStou%20falando%20como%20Junior%20Tura%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-600 text-white py-3 rounded-xl font-bold text-center"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
