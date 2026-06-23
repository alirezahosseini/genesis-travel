import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faXTwitter, faDiscord } from '@fortawesome/free-brands-svg-icons';
import siteData from '../data/siteData.json';

export default function Footer() {
  return (
    <footer className="relative min-h-[500px] overflow-hidden text-white">
      {/* Background image - beach/ocean aerial view */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-teal-900/60 to-teal-950/95" />
      </div>

      {/* Large Genesis watermark text */}
      <div className="relative z-10 overflow-hidden px-4 pt-16 sm:pt-24">
        <h2 className="text-center text-6xl font-bold tracking-tighter text-white/20 sm:text-8xl md:text-9xl lg:text-[180px]">
          Genesis
        </h2>
      </div>

      {/* Footer content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-6 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">Genesis</span>
            </Link>

            {/* Social icons */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-teal-900"
                aria-label="YouTube"
              >
                <FontAwesomeIcon icon={faYoutube} className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-teal-900"
                aria-label="X (Twitter)"
              >
                <FontAwesomeIcon icon={faXTwitter} className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-teal-900"
                aria-label="Discord"
              >
                <FontAwesomeIcon icon={faDiscord} className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Landings */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Landings</h3>
            <ul className="space-y-3">
              {siteData.navLinks.landings.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Second Pages */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Second Pages</h3>
            <ul className="space-y-3">
              {siteData.navLinks.secondPages.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Pages */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Account Pages</h3>
            <ul className="space-y-3">
              {siteData.navLinks.accountPages.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/60">© 2024 PrimeTek</p>
        </div>
      </div>
    </footer>
  );
}
