import { ArrowRight, Rocket, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="relative border-b border-white/10 bg-gradient-to-r from-[#080D0B] via-[#10251D] to-[#080D0B] text-[#F5F7F5]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-10 py-2.5 text-center sm:px-12">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide sm:text-sm">
          <Rocket className="hidden h-4 w-4 shrink-0 text-[#B7FF45] sm:inline-block" aria-hidden="true" />
          <span>
            {siteConfig.announcement.text}{' '}
            <span className="text-[#B7FF45]">{siteConfig.announcement.highlight}</span>
          </span>
        </div>

        <Link
          to={siteConfig.announcement.ctaTo}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#B7FF45] px-3 py-1 text-xs font-bold text-[#080D0B] shadow-[0_0_18px_-4px_rgba(183,255,69,0.65)] transition-all hover:bg-[#c8ff70]"
        >
          <span>{siteConfig.announcement.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#9CA3AF] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
