import { useState, useEffect } from 'react';
import { Heart, Moon, Sun, Menu, X } from 'lucide-react';

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#que-es', label: '¿Qué es?' },
  { href: '#sintomas', label: 'Síntomas' },
  { href: '#alimentacion', label: 'Alimentación' },
  { href: '#prevencion', label: 'Prevención' },
  { href: '#para-ti', label: 'Para Ti' },
  { href: '#estudiantes', label: 'Estudiantes' },
  { href: '#contacto', label: 'Ayuda' },
];

interface NavbarProps {
  dark: boolean;
  toggleDark: () => void;
}

export default function Navbar({ dark, toggleDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-warm-900/90 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blush-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Heart size={16} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-warm-800 dark:text-warm-100 text-sm sm:text-base" style={{ fontFamily: 'Playfair Display, serif' }}>
            Mamá Saludable
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium text-warm-600 dark:text-warm-300 hover:text-blush-500 dark:hover:text-blush-300 px-3 py-1.5 rounded-full hover:bg-blush-50 dark:hover:bg-warm-800 transition-all"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            className="w-9 h-9 rounded-full flex items-center justify-center text-warm-500 hover:bg-blush-100 dark:hover:bg-warm-700 transition-all"
            aria-label="Modo oscuro"
          >
            {dark ? <Sun size={18} className="text-peach-300" /> : <Moon size={18} />}
          </button>
          <button
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-warm-500 hover:bg-blush-100 dark:hover:bg-warm-700 transition-all"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white dark:bg-warm-900 border-t border-warm-100 dark:border-warm-700 px-4 py-4 space-y-1 animate-fade-in">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-warm-600 dark:text-warm-300 hover:text-blush-500 px-4 py-2.5 rounded-2xl hover:bg-blush-50 dark:hover:bg-warm-800 transition-all"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
