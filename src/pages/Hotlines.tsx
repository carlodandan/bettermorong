import React, { useState, useMemo, useId } from 'react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import TransparencyHeroBanner from '../components/ui/TransparencyHeroBanner';
import SEO from '../components/SEO';
import {
  ALL_HOTLINES,
  HOTLINE_CATEGORIES,
  type HotlineItem,
} from '../data/hotlinesData';
import {
  PhoneCall,
  Search,
  Copy,
  Check,
  ShieldAlert,
  AlertTriangle,
  Building2,
  Clock,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';

const Hotlines: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const searchInputId = useId();

  const handleCopy = (num: string) => {
    // Strip non-digit characters for clean calling or copy pure string
    const cleaned = num.replace(/\s+/g, ' ');
    navigator.clipboard.writeText(cleaned);
    setCopiedNumber(num);
    setTimeout(() => {
      setCopiedNumber(null);
    }, 2000);
  };

  const filteredHotlines = useMemo(() => {
    return ALL_HOTLINES.filter(item => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase().trim();
      const matchName = item.name.toLowerCase().includes(query);
      const matchDesc = item.description.toLowerCase().includes(query);
      const matchAgency = item.agency?.toLowerCase().includes(query) ?? false;
      const matchNumbers = item.numbers.some(num =>
        num.toLowerCase().includes(query)
      );

      return matchName || matchDesc || matchAgency || matchNumbers;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO
        title="Philippines & Morong Emergency Hotlines"
        description="Comprehensive directory of official 24/7 emergency hotlines, disaster rescue, police, fire, health crisis, and public utility contacts for Morong, Rizal and the Philippines."
        keywords="Philippines hotlines, Morong emergency numbers, 911 Philippines, MDRRMO hotline, 8888 complaint, PNP hotline, Red Cross 143"
        url="/philippines-hotlines"
      />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <Breadcrumbs className="mb-6" />

        <TransparencyHeroBanner
          badge="Official 24/7 Civic Emergency Directory"
          badgeIcon={
            <ShieldAlert
              className="w-3.5 h-3.5 text-red-300"
              aria-hidden="true"
            />
          }
          title="Philippines & Morong Hotlines"
          description="Direct access to nationwide 24/7 emergency dispatch, disaster rescue, police, medical services, utilities, and local Morong frontline desks."
          tags={[
            { label: 'Municipality of Morong, Rizal' },
            { label: 'Nationwide 24/7 Dispatch', highlight: true },
            { label: 'MDRRMO & National 911' },
          ]}
        />

        {/* Quick Emergency Action Call Strip */}
        <div className="bg-gradient-to-r from-red-500/10 via-red-50 to-white border border-red-200 rounded-2xl p-4 sm:p-5 mb-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
            <div>
              <div className="text-xs uppercase tracking-wider text-red-900 font-bold">
                Immediate Danger or Medical Emergency?
              </div>
              <p className="text-xs text-red-700 mt-0.5">
                Dispatchers are on standby 24/7 for police, fire, and ambulance
                response.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:911"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-2.5 px-5 min-h-[44px] rounded-xl shadow-xs transition-colors text-sm"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Call 911
            </a>
            <a
              href="tel:09171350541"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-gray-50 border border-gray-300 font-bold py-2.5 px-4 min-h-[44px] rounded-xl transition-colors text-sm text-center shadow-2xs"
            >
              <PhoneCall
                className="h-4 w-4 text-primary-700"
                aria-hidden="true"
              />
              Morong Rescue
            </a>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 mb-8 shadow-xs">
          <div className="relative mb-5">
            <label htmlFor={searchInputId} className="sr-only">
              Search emergency hotlines by agency, service, or number
            </label>
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={searchInputId}
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search hotlines by agency, service, or number (e.g. 911, MDRRMO, Police, Meralco, Water, Mental Health)..."
              className="w-full pl-11 pr-16 py-3 min-h-[44px] text-sm md:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear hotline search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2.5 py-1.5 min-h-[32px] rounded-lg cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter hotlines by category"
          >
            {HOTLINE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-primary-700 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live region for clipboard copy announcements */}
        <div className="sr-only" aria-live="polite">
          {copiedNumber ? `Copied ${copiedNumber} to clipboard` : ''}
        </div>

        {/* Results Count Summary */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 mb-6 px-1"
        >
          <p className="text-sm font-medium text-gray-600">
            Showing{' '}
            <span className="font-bold text-gray-900">
              {filteredHotlines.length}
            </span>{' '}
            {filteredHotlines.length === 1 ? 'hotline' : 'hotlines'}
            {searchQuery && (
              <span>
                {' '}
                matching &ldquo;
                <span className="font-semibold text-primary-700">
                  {searchQuery}
                </span>
                &rdquo;
              </span>
            )}
          </p>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="text-xs font-semibold text-primary-700 hover:underline py-1 px-2 rounded cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Hotlines Grid */}
        {filteredHotlines.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredHotlines.map((hotline: HotlineItem) => {
              const isLocal = hotline.category === 'local-morong';
              const isCritical = hotline.category === 'critical';

              return (
                <div
                  key={hotline.id}
                  className={`bg-white border rounded-2xl p-5 md:p-6 flex flex-col justify-between transition-all hover:shadow-sm ${
                    isLocal
                      ? 'border-primary-200 bg-gradient-to-br from-white to-primary-50/30'
                      : isCritical
                        ? 'border-red-200'
                        : 'border-gray-200'
                  }`}
                >
                  <div>
                    {/* Category Badge & Availability */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${
                          isLocal
                            ? 'bg-primary-100 text-primary-800'
                            : isCritical
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {hotline.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {hotline.availability}
                      </span>
                    </div>

                    {/* Hotline Title & Agency */}
                    <h2 className="text-base md:text-lg font-bold text-gray-950 leading-snug">
                      {hotline.name}
                    </h2>
                    {hotline.agency && (
                      <p className="text-xs text-gray-600 font-medium mt-0.5 flex items-center gap-1">
                        <Building2
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                        {hotline.agency}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                      {hotline.description}
                    </p>
                  </div>

                  {/* Phone Numbers List & Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-gray-100 space-y-2">
                    {hotline.numbers.map(num => {
                      const cleanTel = num.replace(/[^\d+]/g, '');
                      const isCopied = copiedNumber === num;

                      return (
                        <div
                          key={num}
                          className="flex flex-wrap items-center justify-between gap-2 bg-gray-50 hover:bg-gray-100/80 p-2.5 rounded-xl border border-gray-200/80 transition-colors"
                        >
                          <a
                            href={`tel:${cleanTel}`}
                            className="flex items-center gap-2 font-mono font-bold text-sm md:text-base text-primary-700 hover:text-primary-800 transition-colors py-1"
                            aria-label={`Dial ${hotline.name} at ${num}`}
                          >
                            <PhoneCall
                              className="h-4 w-4 shrink-0 text-primary-600"
                              aria-hidden="true"
                            />
                            <span>{num}</span>
                          </a>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopy(num)}
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 min-h-[36px] rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-colors cursor-pointer"
                              aria-label={`Copy ${hotline.name} number ${num}`}
                            >
                              {isCopied ? (
                                <>
                                  <Check
                                    className="h-3.5 w-3.5 text-green-600"
                                    aria-hidden="true"
                                  />
                                  <span className="text-green-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy
                                    className="h-3.5 w-3.5 text-gray-600"
                                    aria-hidden="true"
                                  />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>

                            <a
                              href={`tel:${cleanTel}`}
                              aria-label={`Call ${hotline.name} at ${num}`}
                              className="inline-flex items-center justify-center gap-1 text-xs font-bold px-3 py-1.5 min-h-[36px] rounded-md bg-primary-600 hover:bg-primary-700 text-white transition-colors"
                            >
                              Call
                            </a>
                          </div>
                        </div>
                      );
                    })}

                    {/* Extra Badges & Links */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600 pt-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {hotline.tollFree && (
                          <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                            Toll-Free
                          </span>
                        )}
                        {hotline.smsAvailable && (
                          <span className="text-blue-700 font-semibold flex items-center gap-0.5">
                            <MessageSquare
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                            SMS / Text Available
                          </span>
                        )}
                      </div>
                      {hotline.website && (
                        <a
                          href={hotline.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-primary-700 hover:underline font-medium py-1"
                        >
                          <span>Website</span>
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          <span className="sr-only">
                            {' '}
                            for {hotline.name} (opens in new tab)
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
            <AlertTriangle
              className="h-10 w-10 text-amber-500 mx-auto mb-3"
              aria-hidden="true"
            />
            <h2 className="text-lg font-bold text-gray-900 mb-1">
              No Hotlines Found
            </h2>
            <p className="text-gray-600 text-sm max-w-md mx-auto mb-5">
              No matching hotlines were found for &ldquo;{searchQuery}&rdquo;.
              Try another agency name, number, or clear your search filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 min-h-[40px] bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Civic Guidelines Box */}
        <div className="mt-12 bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
          <h2 className="text-base font-bold text-gray-900 mb-2">
            Emergency Calling Guidelines
          </h2>
          <ul className="text-xs md:text-sm text-gray-600 space-y-2 list-disc list-inside">
            <li>
              <strong>State Your Exact Location First:</strong> Always tell the
              emergency operator your barangay, sitio, landmark, and street name
              immediately so responders can be dispatched even if the call
              drops.
            </li>
            <li>
              <strong>Keep Lines Clear:</strong> Emergency dispatch hotlines
              like 911, 117, and MDRRMO must remain available for
              life-threatening situations. For general non-emergency municipal
              inquiries, contact the respective department during standard
              operating hours (8:00 AM – 5:00 PM).
            </li>
            <li>
              <strong>Power Outages &amp; Fallen Lines:</strong> To report
              hazardous electric lines in Morong, call Meralco directly at{' '}
              <strong>16211</strong> or notify the Morong Fire Station at{' '}
              <strong>0908-441-7754</strong>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hotlines;
