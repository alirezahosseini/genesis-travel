import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import siteData from '../data/siteData.json';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const navGroups = [
    { title: 'Landings', key: 'landings', items: siteData.navLinks.landings },
    { title: 'Second Pages', key: 'secondPages', items: siteData.navLinks.secondPages },
    { title: 'Account Pages', key: 'accountPages', items: siteData.navLinks.accountPages },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 py-3 shadow-lg backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
            isScrolled ? 'bg-blue-600' : 'bg-white/20 backdrop-blur-sm'
          }`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          </div>
          <span className={`text-xl font-bold transition-colors ${
            isScrolled ? 'text-slate-900' : 'text-white'
          }`}>
            Genesis
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <div
              key={group.key}
              className="group relative"
              onMouseEnter={() => setOpenDropdown(group.key)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isScrolled
                    ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {group.title}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`h-3 w-3 transition-transform duration-200 ${
                    openDropdown === group.key ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`dropdown-menu absolute left-0 top-full pt-2 ${
                  openDropdown === group.key ? '!visible !opacity-100 !translate-y-0' : ''
                }`}
              >
                <div className="min-w-[200px] rounded-xl border border-slate-100 bg-white p-2 shadow-2xl">
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block rounded-lg px-4 py-2.5 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/pricing"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              isScrolled
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white text-slate-900 hover:bg-blue-50'
            }`}
          >
            Buy Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${
            isScrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          <FontAwesomeIcon icon={mobileMenuOpen ? faTimes : faBars} className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden ${
          mobileMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0'
        } overflow-hidden bg-white transition-all duration-300`}
      >
        <div className="space-y-1 px-4 pb-6 pt-2">
          {navGroups.map((group) => (
            <div key={group.key} className="border-b border-slate-100 py-2">
              <button
                onClick={() =>
                  setOpenDropdown(openDropdown === group.key ? null : group.key)
                }
                className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold text-slate-900"
              >
                {group.title}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`h-3 w-3 transition-transform ${
                    openDropdown === group.key ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all ${
                  openDropdown === group.key ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="space-y-1 py-2 pl-4">
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link
            to="/pricing"
            className="mt-4 block rounded-full bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
