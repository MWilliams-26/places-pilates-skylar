import type { CSSProperties } from 'react';
import { Monogram, Wordmark } from './Brand';

/**
 * Collage pieces drawn from the mood board. The marquee and script page
 * are built in HTML so their words stay real text. Photographic
 * cutouts are generated concept stand-ins, always tagged as such, until
 * Places photography replaces them (docs/ASSETS.md).
 */

export function ConceptImage({
  src,
  alt,
  width,
  height,
  className = '',
  style,
  tagPosition = 'end',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  tagPosition?: 'start' | 'end';
}) {
  return (
    <figure className={`concept ${className}`} style={style}>
      <img src={src} alt={`Concept image: ${alt}`} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption className={`concept__tag concept__tag--${tagPosition}`}>Concept image</figcaption>
    </figure>
  );
}

/**
 * Broadway theatre marquee: a photographic marquee (concept image) whose
 * blank sign face carries the real wordmark and copy as live text.
 */
export function TheatreMarquee({ className = '' }: { className?: string }) {
  return (
    <figure className={`theatre-marquee ${className}`}>
      <img
        src="/images/concept-theatre-marquee.webp"
        alt=""
        width={1400}
        height={560}
        decoding="async"
        className="theatre-marquee__photo"
      />
      <div className="theatre-marquee__face" role="img" aria-label="Theatre marquee: Now playing, Places, Pilates, starring you">
        <span className="theatre-marquee__line" aria-hidden="true">
          Now
          <br />
          playing
        </span>
        <Wordmark className="theatre-marquee__title" />
        <span className="theatre-marquee__line" aria-hidden="true">
          Starring
          <br />
          you
        </span>
      </div>
      <figcaption className="concept__tag concept__tag--end">Concept image</figcaption>
    </figure>
  );
}

/** A typed script title page with the monogram: "script instead of equipment". */
export function ScriptPage({ className = '' }: { className?: string }) {
  return (
    <div className={`script-page ${className}`}>
      <Monogram className="script-page__mark" />
      <p className="script-page__title">PLACES, PILATES</p>
      <p className="script-page__sub">A movement piece in one act</p>
      <p className="script-page__by">
        by
        <br />
        Skylar Soehner
      </p>
      <p className="script-page__foot">
        Draft · New York
        <br />
        All bodies welcome
      </p>
    </div>
  );
}
