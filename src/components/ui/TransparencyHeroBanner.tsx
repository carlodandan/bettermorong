import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export interface TransparencyTag {
  label: string;
  highlight?: boolean;
}

export interface TransparencyHeroBannerProps {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: string;
  description?: string;
  tags?: TransparencyTag[];
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  className?: string;
}

export default function TransparencyHeroBanner({
  badge = 'Transparency & Public Accountability',
  badgeIcon,
  title,
  description,
  tags = [
    { label: 'Municipality of Morong, Rizal' },
    { label: 'Full Disclosure Policy' },
    { label: 'Official Public Record', highlight: true },
  ],
  action,
  className = '',
}: TransparencyHeroBannerProps) {
  return (
    <div
      className={`bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-5 sm:p-8 shadow-md relative overflow-hidden mb-8 print:bg-none print:bg-white print:text-black print:rounded-none print:p-0 print:pb-4 print:mb-5 print:shadow-none print:border-b print:border-gray-400 ${className}`}
    >
      {/* Ambient background glow */}
      <div
        className="absolute -right-16 -bottom-16 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-blue-200 mb-3 border border-white/10 print:bg-transparent print:backdrop-blur-none print:text-gray-700 print:border-0 print:px-0 print:py-0 print:mb-1 print:uppercase print:tracking-wide">
          {badgeIcon || (
            <ShieldCheck
              className="w-3.5 h-3.5 text-blue-300 print:hidden"
              aria-hidden="true"
            />
          )}
          <span>{badge}</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight print:text-black">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="text-blue-200/90 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed print:text-gray-800 print:text-xs">
            {description}
          </p>
        )}

        {/* Bottom Tags / Meta & Action */}
        {(tags.length > 0 || action) && (
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-5 pt-4 border-t border-white/10 text-xs text-blue-200 print:mt-3 print:pt-2 print:border-gray-300 print:text-gray-700">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`px-2.5 py-1 rounded-md print:bg-transparent print:text-black print:border print:border-gray-400 print:px-2 print:py-0.5 ${
                  tag.highlight
                    ? 'bg-blue-500/20 text-white font-semibold border border-blue-400/30'
                    : 'bg-white/10 text-blue-200'
                }`}
              >
                {tag.label}
              </span>
            ))}

            {action && (
              <a
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-blue-200 hover:text-white transition-colors underline sm:ml-auto font-medium py-1 print:hidden"
              >
                <span>{action.label}</span>
                {action.external && (
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                )}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
