import { FileDown, ExternalLink } from 'lucide-react';
import type { DownloadableForm } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

export default function DownloadableFormsCard({
  forms,
}: {
  forms: DownloadableForm[];
}) {
  const { t } = useTranslation();

  if (!forms || forms.length === 0) return null;

  return (
    <div className="mb-8 p-5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-3 print:mb-5 print:p-3.5 print:border-gray-400 print:bg-white print:rounded-none">
      <div className="flex items-center gap-2">
        <FileDown
          className="w-5 h-5 text-primary-700 shrink-0 print:hidden"
          aria-hidden="true"
        />
        <h2 className="text-base font-bold text-gray-900 print:text-black print:m-0 print:border-none print:p-0">
          {t(
            'serviceGuide.downloadableFormsTitle',
            'Official Downloadable Blank Forms & Templates'
          )}
        </h2>
      </div>
      <p className="text-xs text-gray-600 print:text-gray-800">
        {t(
          'serviceGuide.downloadableFormsSubtitle',
          'Print and accomplish these official forms before proceeding to Municipal Hall to save time.'
        )}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 print:grid-cols-1 print:gap-2">
        {forms.map((form, idx) => {
          const isExternal =
            form.url.startsWith('http://') || form.url.startsWith('https://');
          const resolvedUrl = isExternal
            ? form.url
            : `https://bettermorong.org${form.url.startsWith('/') ? '' : '/'}${form.url}`;

          return (
            <a
              key={idx}
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 min-h-[48px] bg-white border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-xs transition group cursor-pointer print:block print:min-h-0 print:p-2 print:border-gray-300 print:rounded-none print:no-underline!"
            >
              <div className="flex items-center gap-2.5 min-w-0 print:flex-wrap print:gap-1.5">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 uppercase shrink-0 print:bg-white print:text-black print:border print:border-gray-500 print:rounded-none">
                  {form.fileType || 'PDF'}
                </span>
                <span className="text-xs font-semibold text-gray-900 group-hover:text-primary-700 line-clamp-2 sm:line-clamp-none print:text-black print:line-clamp-none">
                  {form.title}
                </span>
              </div>
              <div className="hidden print:block text-[10px] font-mono text-gray-700 break-all mt-1 underline">
                {resolvedUrl}
              </div>
              {isExternal ? (
                <ExternalLink
                  className="w-3.5 h-3.5 text-gray-500 group-hover:text-primary-600 shrink-0 ml-2 print:hidden"
                  aria-hidden="true"
                />
              ) : (
                <FileDown
                  className="w-3.5 h-3.5 text-gray-500 group-hover:text-primary-600 shrink-0 ml-2 print:hidden"
                  aria-hidden="true"
                />
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
