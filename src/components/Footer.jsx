import { NavLink } from 'react-router-dom';
import { BRAND } from '../data/brand';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      
      <span className="font-body text-xl font-semibold text-[#F5F0E8]">Cozi</span>
     
      <span className="font-body text-xl font-semibold text-[#F5F0E8]">Cafe</span>
    </div>
  );
}

const navItems = [
  { to: '/', label: 'HOME' },
  { to: '/menu', label: 'MENU' },
  { to: '/about', label: 'ABOUT' },
  { to: '/contact', label: 'CONTACT' },
];

export default function Footer() {
  const linkClass = "font-body text-sm font-medium uppercase tracking-wide text-[#F5F0E8] hover:text-[#F5F0E8]/80 transition-colors";

  return (
    <footer className="bg-[#884721] text-[#F5F0E8] border-b border-[#4A2E22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-8">
          <NavLink to="/" className="flex-shrink-0">
            <Logo />
          </NavLink>

          <ul className="flex flex-wrap justify-center md:justify-center gap-8 md:gap-12">
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center md:justify-end gap-6">
            <a
              href={`https://instagram.com/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F0E8] hover:text-[#F5F0E8]/80 transition-colors p-1"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F0E8] hover:text-[#F5F0E8]/80 transition-colors p-1"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <p className="font-body text-[#F5F0E8]/90 text-xs md:text-sm text-center mt-10 pt-8 border-t border-[#4A2E22]">
          Copyright © {new Date().getFullYear()} Cozi Cafe
        </p>
      </div>
    </footer>
  );
}
