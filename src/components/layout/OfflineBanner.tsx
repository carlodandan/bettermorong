import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { WifiOff, Wifi, PhoneCall, ShieldAlert, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export default function OfflineBanner() {
  const { t } = useTranslation();
  const [isOffline, setIsOffline] = useState(() => {
    return typeof navigator !== 'undefined' ? !navigator.onLine : false;
  });
  const [showReconnected, setShowReconnected] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const reconnectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setDismissed(false);
      setShowReconnected(true);
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      reconnectTimerRef.current = window.setTimeout(() => {
        setShowReconnected(false);
      }, 4000);
    };

    const handleOffline = () => {
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      setIsOffline(true);
      setShowReconnected(false);
      setDismissed(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
    };
  }, []);

  if (showReconnected) {
    return (
      <aside
        aria-label="Network status"
        role="status"
        aria-live="polite"
        className="bg-emerald-700 text-white text-xs sm:text-sm py-2 px-4 shadow-sm z-50 print:hidden animate-fade-in"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Wifi
              className="w-4 h-4 text-emerald-200 shrink-0"
              aria-hidden="true"
            />
            <span className="font-medium">
              {t(
                'offline.reconnected',
                'Connection restored! You are viewing live municipal data.'
              )}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowReconnected(false)}
            className="text-emerald-100 hover:text-white transition p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md cursor-pointer"
            aria-label="Dismiss network status banner"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    );
  }

  if (!isOffline || dismissed) {
    return null;
  }

  return (
    <aside
      aria-label="Offline Mode"
      role="status"
      aria-live="polite"
      className="bg-amber-700 text-white text-xs sm:text-sm py-2.5 px-4 shadow-md z-50 print:hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Notice Info */}
        <div className="flex items-start sm:items-center gap-2.5">
          <div
            className="p-1 bg-amber-800/80 rounded-md shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          >
            <WifiOff className="w-4 h-4 text-amber-100" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold">
              {t('offline.bannerTitle', 'Typhoon / Offline Mode Active')}:{' '}
            </span>
            <span className="text-amber-50">
              {t(
                'offline.bannerMessage',
                'You are currently offline. Emergency hotlines and disaster preparedness guides remain fully cached on your device.'
              )}
            </span>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 pl-7 sm:pl-0">
          <Link
            to="/philippines-hotlines"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold rounded-md border border-amber-500/50 transition cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('offline.viewHotlines', 'Hotlines')}</span>
          </Link>
          <Link
            to="/services/disaster-preparedness"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold rounded-md border border-amber-500/50 transition cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('offline.viewDisasterGuides', 'Disaster Guides')}</span>
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-amber-100 hover:text-white hover:bg-amber-800 transition ml-1 cursor-pointer"
            aria-label="Dismiss offline banner"
            title="Dismiss banner"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
