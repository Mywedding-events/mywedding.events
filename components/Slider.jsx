'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const TOTAL = 3;
const WHATSAPP = 'https://wa.me/96178822978';

function WhatsAppButton() {
  return (
    <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
      Contact us on WhatsApp <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Slider() {
  const [i, setI] = useState(0);
  const wheelLockRef = useRef(false);
  const touchStartRef = useRef(null);
  const hasRestoredRef = useRef(false);

  const go = useCallback((idx) => {
    const next = Math.max(0, Math.min(TOTAL - 1, idx));
    setI(next);
    try {
      localStorage.setItem('mwe_home_slide', String(next));
    } catch (_) {}
  }, []);

  useEffect(() => {
    if (hasRestoredRef.current) return;
    hasRestoredRef.current = true;
    try {
      const saved = parseInt(localStorage.getItem('mwe_home_slide') || '0', 10);
      if (Number.isFinite(saved)) setI(Math.max(0, Math.min(TOTAL - 1, saved)));
    } catch (_) {}
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    };
    const onWheel = (e) => {
      if (wheelLockRef.current) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 12) return;
      wheelLockRef.current = true;
      go(i + (d > 0 ? 1 : -1));
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 850);
    };
    const onTouchStart = (e) => {
      touchStartRef.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
      if (touchStartRef.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStartRef.current;
      if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
      touchStartRef.current = null;
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [i, go]);

  const slideClass = (k) => 'slide' + (k === i ? ' is-active' : '');

  return (
    <div className="stage">
      <div className="track" id="track" style={{ transform: `translateX(${-i * 100}%)` }}>
        <section className={slideClass(0)} data-screen-label="Slide 01: Welcome">
          <div className="slide__content">
            <div className="inner">
              <p className="eyebrow anim d1">Lebanon · English, Arabic &amp; French</p>
              <h1 className="lead anim d2">
                Digital wedding invitations,
                <br />
                with <em>RSVP</em>.
              </h1>
              <p className="sub anim d3">
                Custom-designed for Lebanese brides and grooms, shared on WhatsApp with built-in
                RSVP tracking, personal guest links, and venue maps. Also for engagements, Kateb
                Kteb, baptisms and Awwal Erbene.
              </p>
              <ul className="occasions anim d3">
                <li>Weddings</li>
                <li>Engagements</li>
                <li>Kateb Kteb</li>
                <li>Baptisms</li>
                <li>Birthdays</li>
                <li>Awwal Erbene</li>
                <li>&amp; more</li>
              </ul>
              <div className="actions anim d4">
                <Link className="btn btn--accent" href="/digital-wedding-invitation">
                  Create your invitation
                </Link>
                <WhatsAppButton />
              </div>
            </div>
          </div>
          <div className="slide__media">
            <img
              className="ph-img"
              style={{ objectPosition: '50% 40%' }}
              src="/images/santorini-wedding-couple-portrait.png"
              alt="Bride and groom portrait for a custom digital wedding invitation with RSVP in Lebanon"
              width="2160"
              height="2700"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </section>

        <section className={slideClass(1)} data-screen-label="Slide 02: Digital Invitation">
          <div className="slide__content">
            <div className="inner">
              <p className="eyebrow anim d1">Digital Wedding Invitation with RSVP</p>
              <h2 className="lead anim d2">
                An invitation
                <br />
                worthy of the <em>day</em>.
              </h2>
              <div className="price-row anim d3">
                <span className="price">
                  <sup>$</sup>99
                </span>
                <span className="price-note">one-time · unlimited guests</span>
              </div>
              <ul className="mini-list anim d3">
                <li>Custom design with ceremony &amp; reception maps and music</li>
                <li>WhatsApp-ready RSVP tracking with an email after every reply</li>
                <li>A personal link for every guest or family in Lebanon &amp; abroad</li>
              </ul>
              <div className="actions anim d4">
                <Link className="btn" href="/digital-wedding-invitation-with-rsvp">
                  Explore RSVP features
                </Link>
                <WhatsAppButton />
              </div>
            </div>
          </div>
          <div className="slide__media">
            <img
              className="ph-img"
              style={{ objectPosition: 'center' }}
              src="/images/digital-wedding-invitation-phone-mockup.png"
              alt="An elegant digital wedding invitation displayed on a phone with RSVP and venue details"
              width="1072"
              height="1467"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <section className={slideClass(2)} data-screen-label="Slide 03: Guest Photo QR">
          <div className="slide__content">
            <div className="inner">
              <p className="eyebrow anim d1">
                Guest Photo QR ·{' '}
                <span
                  className="serif-italic"
                  style={{ textTransform: 'none', letterSpacing: 0, fontSize: '1.2em' }}
                >
                  $49
                </span>
              </p>
              <h2 className="lead anim d2">
                Every photo,
                <br />
                from <em>every</em> guest.
              </h2>
              <p className="sub anim d3">
                One little QR code on each wedding table. Guests scan, upload the moments they
                captured, and your whole shared photo gallery fills itself—no apps, no chasing, one
                flat $49.
              </p>
              <div className="actions anim d4">
                <Link className="btn btn--accent" href="/wedding-photo-qr-code">
                  How it works
                </Link>
                <WhatsAppButton />
              </div>
            </div>
          </div>
          <div className="slide__media">
            <img
              className="ph-img"
              style={{ objectPosition: '45% 46%' }}
              src="/images/wedding-guest-photo-qr-code.png"
              alt="A wedding guest scanning a 'Capture the Love' table card QR code to upload photos to a shared gallery"
              width="1136"
              height="1385"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>
      </div>

      <noscript>
        <div className="noscript-content">
          <section>
            <h2>Digital wedding invitations with RSVP in Lebanon.</h2>
            <p>
              Send a custom digital wedding invitation on WhatsApp in English, Arabic or French,
              with RSVP tracking, personalized guest links, and venue maps for a one-time $99.
            </p>
            <p>
              <Link href="/digital-wedding-invitation">Digital wedding invitation ($99)</Link> ·{' '}
              <Link href="/digital-wedding-invitation-with-rsvp">Invitation with RSVP</Link> ·{' '}
              <Link href="/digital-wedding-invitations-lebanon">Lebanon</Link> ·{' '}
              <Link href="/ar/digital-wedding-invitations-lebanon" lang="ar">
                دعوات زفاف إلكترونية في لبنان
              </Link>
            </p>
          </section>
        </div>
      </noscript>

      <button
        className="arrow arrow--prev"
        aria-label="Previous"
        disabled={i === 0}
        onClick={() => go(i - 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        className="arrow arrow--next"
        aria-label="Next"
        disabled={i === TOTAL - 1}
        onClick={() => go(i + 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <nav className="home-quicklinks" aria-label="Popular guides">
        <Link href="/digital-wedding-invitations-lebanon">Lebanon</Link>
        <Link href="/digital-wedding-invitation-with-rsvp">With RSVP</Link>
        <Link href="/ar/digital-wedding-invitations-lebanon" lang="ar">
          عربي
        </Link>
        <Link href="/kateb-kteb-invitation">Kateb Kteb</Link>
        <Link href="/faq">FAQ</Link>
      </nav>

      <div className="dots">
        {Array.from({ length: TOTAL }).map((_, idx) => (
          <button
            key={idx}
            className={'dot' + (idx === i ? ' is-active' : '')}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => go(idx)}
          />
        ))}
      </div>
      <div className="counter">
        <b>{String(i + 1).padStart(2, '0')}</b> / <span>{String(TOTAL).padStart(2, '0')}</span>
      </div>
    </div>
  );
}
