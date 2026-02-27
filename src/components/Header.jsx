import { useState, useCallback } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'HOME' },
  { to: '/menu', label: 'MENU' },
  { to: '/about', label: 'ABOUT' },
  { to: '/contact', label: 'CONTACT' },
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
    
      <span className="font-body font-bold text-[#8A451E] text-xl uppercase tracking-tight">COZI</span>
      
      
      <span className="font-body font-bold text-[#8A451E] text-xl uppercase tracking-tight">CAFE</span>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => setMenuOpen((p) => !p), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const navLinkClass = "font-body text-sm font-medium uppercase tracking-wide text-black hover:text-[#8A451E] transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-[#F5F0E8] border-b border-[#8A451E]/15">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 gap-8">
    
          <ul className="hidden md:flex items-center gap-12 flex-1 ">
            <li>
              <NavLink to="/" onClick={closeMenu} className={navLinkClass}>
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" onClick={closeMenu} className={navLinkClass}>
                MENU
              </NavLink>
            </li>
          </ul>

          {/* Center logo */}
          <NavLink to="/" onClick={closeMenu} className="flex-shrink-0 order-first md:order-none">
            <Logo />
          </NavLink>

          {/* Right nav: ABOUT, CONTACT */}
          <ul className="hidden md:flex items-center gap-12 flex-1 justify-end">
            <li>
              <NavLink to="/about" onClick={closeMenu} className={navLinkClass}>
                ABOUT
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMenu} className={navLinkClass}>
                CONTACT
              </NavLink>
            </li>
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={toggleMenu}
            className="md:hidden p-2 -mr-2 rounded border border-[#8A451E]/30 text-[#8A451E] min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        <div className={`md:hidden overflow-hidden transition-all ${menuOpen ? 'max-h-64' : 'max-h-0'}`}>
          <ul className="py-4 space-y-2">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={closeMenu}
                  className="block py-3 px-4 font-body text-sm uppercase text-[#8A451E]"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
