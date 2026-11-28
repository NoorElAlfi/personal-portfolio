import React from 'react';
import ChatMount from './ChatMount';

const footerLink = 'footer-contact-link inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink';

function Footer() {
  return (
    <>
      <footer className="site-footer mt-16 border-t border-line">
        <div className="mx-auto max-w-[80rem] px-5 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-sm font-bold tracking-tight text-ink">Noor El Alfi<span className="text-brand-600 dark:text-signal">.</span></p>
              <p className="mt-1.5 font-mono text-micro uppercase tracking-[0.14em] text-faint">© {new Date().getFullYear()} · AI / Security / Research</p>
            </div>
            <nav aria-label="Contact" className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href="https://www.linkedin.com/in/noor-el-alfi-527a1a20a/" target="_blank" rel="noopener noreferrer" className={footerLink}>LinkedIn</a>
              <a href="https://github.com/NoorElAlfi" target="_blank" rel="noopener noreferrer" className={footerLink}>GitHub</a>
              <a href="mailto:noor.alfi@gmail.com" className={footerLink}>Email</a>
              {/* While the footer is on screen, the "Ask this site" launcher docks here, after Email. */}
              <span id="chat-launcher-slot" className="inline-flex min-h-10 items-center" />
            </nav>
          </div>
        </div>
      </footer>
      {/* "Ask this site" search; renders nothing when the build published no index. */}
      <ChatMount />
    </>
  );
}

export default Footer;
