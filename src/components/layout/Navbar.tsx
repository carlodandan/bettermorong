import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Menu,
  ExternalLink,
  ChevronDown,
  Globe,
  Search,
  Clock,
  PhoneCall,
  Users,
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudDrizzle,
  CloudFog,
} from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import type { LanguageType } from '../../types/index';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../../i18n/languages';
import { usePhilippineTime } from '../../hooks/usePhilippineTime';
import { useMorongWeather } from '../../hooks/useMorongWeather';

function getWeatherIcon(code: number, className = 'h-3.5 w-3.5') {
  switch (code) {
    case 0:
      return (
        <Sun className={`${className} text-amber-500`} aria-hidden="true" />
      );
    case 1:
    case 2:
      return (
        <CloudSun
          className={`${className} text-amber-500`}
          aria-hidden="true"
        />
      );
    case 3:
      return (
        <Cloud className={`${className} text-slate-500`} aria-hidden="true" />
      );
    case 45:
    case 48:
      return (
        <CloudFog
          className={`${className} text-slate-400`}
          aria-hidden="true"
        />
      );
    case 51:
    case 53:
    case 55:
      return (
        <CloudDrizzle
          className={`${className} text-blue-400`}
          aria-hidden="true"
        />
      );
    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
      return (
        <CloudRain
          className={`${className} text-blue-500`}
          aria-hidden="true"
        />
      );
    case 95:
    case 96:
    case 99:
      return (
        <CloudLightning
          className={`${className} text-purple-600`}
          aria-hidden="true"
        />
      );
    default:
      return (
        <CloudSun
          className={`${className} text-amber-500`}
          aria-hidden="true"
        />
      );
  }
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(
    null
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const { t, i18n } = useTranslation('common');
  const currentLanguage: LanguageType = i18n.language?.startsWith('fil')
    ? 'fil'
    : 'en';
  const pst = usePhilippineTime();
  const { data: weather } = useMorongWeather();

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setActiveMenu(null);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(prev => {
      if (prev) setActiveMenu(null);
      return !prev;
    });
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  const toggleSubmenu = (label: string) => {
    setActiveMenu(activeMenu === label ? null : label);
  };

  const changeLanguage = (newLanguage: LanguageType) => {
    i18n.changeLanguage(newLanguage);
  };

  const isPathActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return (
      location.pathname === href || location.pathname.startsWith(`${href}/`)
    );
  };

  return (
    <header className="bg-white shadow-xs sticky top-0 z-50 print:hidden">
      {/* Top bar with Philippine Standard Time, Live Weather, and Links */}
      <div className="bg-slate-50 border-b border-gray-200">
        <div className="container mx-auto px-4 flex justify-between items-center py-1.5 sm:py-1 sm:min-h-9 gap-2 sm:gap-4 text-xs">
          {/* Left: Dynamic Philippine Standard Time & Morong Weather */}
          <div className="flex items-center space-x-3 text-gray-700 min-w-0">
            <div className="flex items-center gap-1.5 font-medium text-gray-700 whitespace-nowrap truncate">
              <Clock
                className="h-3.5 w-3.5 text-primary-600 shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-primary-800">PHT:</span>
              <span className="font-mono text-gray-900 truncate">
                {pst.fullFormatted}
              </span>
            </div>
            <span className="text-gray-300 hidden md:inline" aria-hidden="true">
              |
            </span>
            <div className="hidden md:flex items-center gap-1 text-gray-700 whitespace-nowrap">
              {getWeatherIcon(
                weather.current.weatherCode,
                'h-3.5 w-3.5 shrink-0'
              )}
              <span className="font-semibold text-gray-800">Morong:</span>
              <span className="font-bold text-gray-950">
                {weather.current.temperature}°C
              </span>
              <span className="text-gray-600">
                ({weather.current.condition})
              </span>
            </div>
          </div>

          {/* Right: Action links & language switcher */}
          <div className="flex items-center space-x-3 text-xs shrink-0">
            <a
              href="https://www.gov.ph"
              className="text-gray-700 hover:text-primary-700 transition-colors hidden sm:inline py-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Official Gov.ph
            </a>
            <a
              href="https://bettergov.ph"
              className="text-gray-700 hover:text-primary-700 transition-colors hidden sm:inline py-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              BetterGov.ph
            </a>
            <div>
              <select
                value={currentLanguage}
                onChange={e => changeLanguage(e.target.value as LanguageType)}
                aria-label={t(
                  'accessibility.selectLanguage',
                  'Select language'
                )}
                className="text-xs border border-gray-300 rounded px-2 py-1 bg-white text-gray-800 hover:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600 min-h-[28px]"
              >
                {Object.entries(LANGUAGES).map(([code, lang]) => (
                  <option key={code} value={code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav aria-label="Primary">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 sm:py-4 gap-3">
            <div className="flex items-center min-w-0">
              <Link
                to="/"
                onClick={closeMenu}
                className="flex items-center group min-w-0 rounded-md"
                aria-current={location.pathname === '/' ? 'page' : undefined}
              >
                <img
                  src="/morong-logo-nobg.svg"
                  alt="BetterMorong Logo"
                  width={48}
                  height={48}
                  className="h-10 w-10 sm:h-12 sm:w-12 mr-2.5 sm:mr-3 object-contain shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0">
                  <div className="text-gray-950 font-bold text-base sm:text-lg leading-tight group-hover:text-primary-700 transition-colors truncate">
                    {import.meta.env.VITE_GOVERNMENT_NAME || 'BetterMorong'}
                  </div>
                  <div className="text-xs text-gray-600 truncate">
                    {t('site_description')}
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop navigation */}
            <ul className="hidden lg:flex items-center space-x-5 xl:space-x-7">
              {mainNavigation.map(item => {
                const navKey = `navbar.${item.label.replace(' ', '').toLowerCase()}`;
                const translatedLabel = t(navKey, item.label);
                const isActive = !item.external && isPathActive(item.href);
                const isDropdownOpen = openDesktopDropdown === item.label;
                const submenuId = `desktop-submenu-${item.label.toLowerCase().replace(/\s+/g, '-')}`;

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() =>
                      item.children && setOpenDesktopDropdown(item.label)
                    }
                    onMouseLeave={() =>
                      item.children && setOpenDesktopDropdown(null)
                    }
                    onBlur={e => {
                      if (
                        item.children &&
                        !e.currentTarget.contains(e.relatedTarget as Node)
                      ) {
                        setOpenDesktopDropdown(null);
                      }
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Escape' && isDropdownOpen) {
                        setOpenDesktopDropdown(null);
                        const trigger = e.currentTarget.querySelector('button');
                        trigger?.focus();
                      }
                    }}
                  >
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-gray-700 hover:text-primary-700 font-medium transition-colors py-1.5"
                      >
                        <span>{translatedLabel}</span>
                        <ExternalLink
                          className="ml-1.5 h-3.5 w-3.5 text-gray-500"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : item.children ? (
                      <div className="flex items-center">
                        <Link
                          to={item.href}
                          aria-current={isActive ? 'page' : undefined}
                          className={`inline-flex items-center font-medium transition-colors py-1.5 ${
                            isActive
                              ? 'text-primary-700 font-semibold underline decoration-2 underline-offset-4'
                              : 'text-gray-700 hover:text-primary-700'
                          }`}
                        >
                          {translatedLabel}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isDropdownOpen}
                          aria-controls={submenuId}
                          aria-label={`${translatedLabel} submenu`}
                          onClick={() =>
                            setOpenDesktopDropdown(
                              isDropdownOpen ? null : item.label
                            )
                          }
                          className="ml-0.5 p-1 rounded text-gray-700 hover:text-primary-700 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isDropdownOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <ul
                          id={submenuId}
                          hidden={!isDropdownOpen}
                          className={`absolute left-0 top-full mt-1.5 w-60 rounded-lg shadow-lg bg-white ring-1 ring-black/10 py-1.5 z-50 ${
                            isDropdownOpen ? 'block' : 'hidden'
                          }`}
                        >
                          {item.children.map(child => (
                            <li key={child.label}>
                              <Link
                                to={child.href}
                                aria-current={
                                  location.pathname === child.href
                                    ? 'page'
                                    : undefined
                                }
                                onClick={() => setOpenDesktopDropdown(null)}
                                className={`text-left block px-4 py-2 text-sm transition-colors ${
                                  location.pathname === child.href
                                    ? 'bg-primary-50 text-primary-800 font-semibold'
                                    : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700'
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`inline-flex items-center font-medium transition-colors py-1.5 ${
                          isActive
                            ? 'text-primary-700 font-semibold underline decoration-2 underline-offset-4'
                            : 'text-gray-700 hover:text-primary-700'
                        }`}
                      >
                        {translatedLabel}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:flex items-center space-x-4 xl:space-x-5">
              <Link
                to="/philippines-hotlines"
                aria-current={
                  isPathActive('/philippines-hotlines') ? 'page' : undefined
                }
                className={`flex items-center text-red-700 hover:text-red-800 font-bold transition-colors py-1.5 ${
                  isPathActive('/philippines-hotlines')
                    ? 'underline decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                <PhoneCall
                  className="h-4 w-4 mr-1 text-red-600"
                  aria-hidden="true"
                />
                {t('navbar.hotlines')}
              </Link>
              <Link
                to="/government/about-morong"
                aria-current={
                  isPathActive('/government/about-morong') ? 'page' : undefined
                }
                className={`flex items-center font-medium transition-colors py-1.5 ${
                  isPathActive('/government/about-morong')
                    ? 'text-primary-700 font-semibold underline decoration-2 underline-offset-4'
                    : 'text-gray-700 hover:text-primary-700'
                }`}
              >
                {t('navbar.about')}
              </Link>
              <Link
                to="/join-us"
                aria-current={isPathActive('/join-us') ? 'page' : undefined}
                className={`flex items-center text-primary-700 hover:text-primary-800 font-semibold transition-colors py-1.5 ${
                  isPathActive('/join-us')
                    ? 'underline decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                <Users
                  className="h-4 w-4 mr-1 text-primary-600"
                  aria-hidden="true"
                />
                {t('navbar.joinUs', 'Join Us')}
              </Link>
              <Link
                to="/search"
                aria-current={isPathActive('/search') ? 'page' : undefined}
                className={`inline-flex items-center text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                  isPathActive('/search')
                    ? 'bg-primary-50 text-primary-800 font-semibold'
                    : 'text-gray-700 hover:text-primary-700 hover:bg-gray-100'
                }`}
              >
                <Search
                  className="h-4 w-4 mr-1.5 text-gray-600"
                  aria-hidden="true"
                />
                {t('navbar.search')}
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center shrink-0">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-controls="mobile-primary-menu"
                aria-label={
                  isOpen
                    ? t('accessibility.closeMenu', 'Close main menu')
                    : t('accessibility.openMenu', 'Open main menu')
                }
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-md text-gray-700 hover:text-primary-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 cursor-pointer"
              >
                {isOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-primary-menu"
          hidden={!isOpen}
          className={`lg:hidden ${isOpen ? 'block' : 'hidden'} max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain border-t border-gray-200 bg-white shadow-lg`}
        >
          <div className="container mx-auto px-3 pt-2 pb-5 space-y-1">
            {mainNavigation.map(item => {
              const navKey = `navbar.${item.label.replace(' ', '').toLowerCase()}`;
              const translatedLabel = t(navKey, item.label);
              const mobileSubmenuId = `mobile-submenu-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
              const isSubOpen = activeMenu === item.label;

              return (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleSubmenu(item.label)}
                        aria-expanded={isSubOpen}
                        aria-controls={mobileSubmenuId}
                        className="w-full flex justify-between items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg cursor-pointer"
                      >
                        <span>{translatedLabel}</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            isSubOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isSubOpen && (
                        <ul
                          id={mobileSubmenuId}
                          className="pl-4 py-1.5 space-y-1 bg-gray-50 rounded-lg mt-1"
                        >
                          <li>
                            <Link
                              to={item.href}
                              onClick={closeMenu}
                              aria-current={
                                location.pathname === item.href
                                  ? 'page'
                                  : undefined
                              }
                              className="flex items-center px-3 py-2.5 min-h-[44px] text-sm font-semibold text-primary-700 hover:bg-gray-100 rounded-md"
                            >
                              All {translatedLabel}
                            </Link>
                          </li>
                          {item.children.map(child => (
                            <li key={child.label}>
                              <Link
                                to={child.href}
                                onClick={closeMenu}
                                aria-current={
                                  location.pathname === child.href
                                    ? 'page'
                                    : undefined
                                }
                                className={`flex items-center px-3 py-2.5 min-h-[44px] text-sm rounded-md ${
                                  location.pathname === child.href
                                    ? 'bg-primary-50 text-primary-800 font-semibold'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-primary-700'
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="w-full flex justify-between items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg"
                    >
                      <span>{translatedLabel}</span>
                      <ExternalLink
                        className="h-4 w-4 text-gray-500"
                        aria-hidden="true"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={closeMenu}
                      aria-current={
                        isPathActive(item.href) ? 'page' : undefined
                      }
                      className="flex items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg"
                    >
                      {translatedLabel}
                    </Link>
                  )}
                </div>
              );
            })}
            <Link
              to="/philippines-hotlines"
              onClick={closeMenu}
              aria-current={
                isPathActive('/philippines-hotlines') ? 'page' : undefined
              }
              className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-base font-bold text-red-700 hover:bg-red-50 rounded-lg"
            >
              <PhoneCall className="h-4 w-4 text-red-600" aria-hidden="true" />
              {t('navbar.hotlines')}
            </Link>
            <Link
              to="/government/about-morong"
              onClick={closeMenu}
              aria-current={
                isPathActive('/government/about-morong') ? 'page' : undefined
              }
              className="flex items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg"
            >
              {t('navbar.about')}
            </Link>
            <Link
              to="/join-us"
              onClick={closeMenu}
              aria-current={isPathActive('/join-us') ? 'page' : undefined}
              className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-base font-semibold text-primary-700 hover:bg-primary-50 rounded-lg"
            >
              <Users className="h-4 w-4 text-primary-600" aria-hidden="true" />
              {t('navbar.joinUs', 'Join Us')}
            </Link>
            <Link
              to="/search"
              onClick={closeMenu}
              aria-current={isPathActive('/search') ? 'page' : undefined}
              className="flex items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg"
            >
              <Search
                className="h-4 w-4 mr-2 text-gray-600"
                aria-hidden="true"
              />
              {t('navbar.search')}
            </Link>
            <Link
              to="/sitemap"
              onClick={closeMenu}
              aria-current={isPathActive('/sitemap') ? 'page' : undefined}
              className="flex items-center px-3 py-2.5 min-h-[44px] text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-primary-700 rounded-lg"
            >
              {t('navbar.sitemap')}
            </Link>
            <div className="px-3 py-3 border-t border-gray-200 mt-2">
              <div className="flex items-center gap-2">
                <Globe
                  className="h-5 w-5 text-gray-700 shrink-0"
                  aria-hidden="true"
                />
                <label
                  htmlFor="mobile-language-select"
                  className="text-sm font-medium text-gray-700"
                >
                  {t('accessibility.selectLanguage', 'Select language')}:
                </label>
                <select
                  id="mobile-language-select"
                  value={currentLanguage}
                  onChange={e => changeLanguage(e.target.value as LanguageType)}
                  className="text-sm border border-gray-300 rounded px-2.5 py-1.5 min-h-[40px] bg-white text-gray-800 hover:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600"
                >
                  {Object.entries(LANGUAGES).map(([code, lang]) => (
                    <option key={code} value={code}>
                      {lang.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
