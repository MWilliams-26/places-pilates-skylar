import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { contactHref, links, nav } from '../content';
import { Monogram, Star, Wordmark } from './Brand';
import { bookingProvider } from '../booking/provider';

/** Masthead for inner pages: a magazine-style section title. */
export function PageHead({ kicker, title, lede, children }: { kicker: string; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="wrap page-head__inner">
        <p className="kicker">
          <Star /> {kicker}
        </p>
        <h1 className="page-head__title">{title}</h1>
        {lede ? <p className="page-head__lede">{lede}</p> : null}
        {children}
        <Monogram className="page-head__p" />
      </div>
    </header>
  );
}

/** A direct invitation to move, with theatre atmosphere and clear next steps. */
export function BookBand({ title = 'Take your place.' }: { title?: ReactNode }) {
  return (
    <section className="book-band" aria-labelledby="book-band-title">
      <picture className="book-band__backdrop" aria-hidden="true">
        <source media="(max-width: 700px)" srcSet="/images/concept-theatre-seats-sm.webp" />
        <img src="/images/concept-theatre-seats.webp" alt="" width={1672} height={941} loading="lazy" />
      </picture>
      <div className="wrap book-band__inner">
        <div className="book-band__copy">
          <p className="kicker kicker--light">Pilates for the performer. A place for everyone.</p>
          <h2 id="book-band-title" className="book-band__title">
            {title}
          </h2>
          <p className="book-band__lede">From the rehearsal room to your everyday routine. Make time to move with intention.</p>
        </div>
        <div className="book-band__actions">
          <Link to="/book" className="btn btn--blush btn--lg">
            Explore the schedule <span aria-hidden="true">↗</span>
          </Link>
          <Link to={bookingProvider.kind === 'live' ? '/book#packs-title' : '/pricing'} className="btn btn--ghost btn--lg">
            Memberships &amp; class packs
          </Link>
          <Link to={contactHref()} className="book-band__question">
            New to Places? Ask us a question <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__home">
            <Wordmark className="footer__wordmark" />
            <span className="sr-only">Places, Pilates home</span>
          </Link>
          <p>Pilates for the performer · New York City</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {[...nav, { label: 'Book', href: '/book' }].map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="footer__links footer__links--social">
          <li>
            <a href={links.instagram} rel="noopener">
              Instagram
            </a>
          </li>
          <li>
            <Link to={contactHref()}>Send a message</Link>
          </li>
        </ul>
      </div>
      <p className="wrap footer__legal">
        <Star /> Website concept for Skylar’s review. Photos tagged @placespilates are Skylar’s own; “Stock photo” and “Concept image”
        tags mark stand-ins. Prices and details are provisional.
      </p>
    </footer>
  );
}

/** A visible marker for copy or facts Skylar still needs to supply or approve. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="placeholder">{children}</span>;
}
