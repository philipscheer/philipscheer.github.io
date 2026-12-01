import Link from 'next/link';
import { social } from '@/content';
import { trackEvent } from '@/lib/integrations';
import type { Dictionary } from '@/content';

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-line/5">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-5 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-sm font-medium text-fg">Philip Scheer</p>
          <p className="mt-1 text-sm text-faint">{dict.footer.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          <Link
            href={`/${dict.locale}/speaking/`}
            className="text-muted transition-colors hover:text-primary"
          >
            {dict.nav.speaking}
          </Link>
          <a href={`/${dict.locale}/feed.xml`} className="text-muted transition-colors hover:text-primary">
            RSS
          </a>
          <a
            href={social.linkedin}
            {...trackEvent('linkedin-click', { place: 'footer' })}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-primary"
          >
            GitHub
          </a>
          <a
            href={`mailto:${social.email}`}
            {...trackEvent('email-click', { place: 'footer' })}
            className="text-muted transition-colors hover:text-primary"
          >
            Email
          </a>
        </div>
      </div>
      <div className="border-t border-line/5 py-4 text-center text-xs text-faint">
        © {new Date().getFullYear()} {dict.footer.rights}
        <span className="mx-2" aria-hidden="true">·</span>
        <a
          href="https://github.com/philipscheer/philipscheer.github.io"
          {...trackEvent('repo-click', { place: 'footer' })}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-primary"
        >
          {dict.footer.source} ★
        </a>
      </div>
    </footer>
  );
}
