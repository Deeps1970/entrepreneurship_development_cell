"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { LoadingScreen } from "@/components/loading-screen";
import { Navigation } from "@/components/navigation";
import { Cursor } from "@/components/cursor";
import { Motion } from "@/components/motion";
import { TeamSection } from "@/components/team-section";
import { ecosystem, stats } from "@/data/site";
import { initiatives } from "@/data/initiatives";
import { events } from "@/data/events";
import { archive } from "@/data/archive";

const ledger = [
  [
    "2026",
    "Venturefest'26 & EDC Summit",
    "SRM Vadapalani's flagship entrepreneurship fest bringing 1,500+ student founders, angel investors, and industry leaders together.",
  ],
  [
    "2025",
    "Incubation Program Introduced",
    "A dedicated launchpad taking student prototypes from ideation to seed-ready validation.",
  ],
  [
    "2025",
    "1,200+ Students Impacted",
    "Empowering undergraduate innovators across engineering and management with zero-cost mentorship.",
  ],
  [
    "2024",
    "EDC DCSE Ecosystem Established",
    "Founded with a vision to build SRM Vadapalani's most dynamic hub for entrepreneurial minds.",
  ],
];

export default function Home() {
  const [node, setNode] = useState(0);
  const [filter, setFilter] = useState("ALL");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const eventDialogRef = useRef<HTMLDivElement>(null);
  const eventTriggerRef = useRef<HTMLElement | null>(null);
  const lightboxButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxImageRef = useRef<string | null>(null);
  lightboxImageRef.current = lightboxImage;
  const selectedEvent = events.find((event) => event.id === selectedEventId);

  useEffect(() => {
    if (!selectedEventId) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    eventDialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxImageRef.current) setLightboxImage(null);
        else setSelectedEventId(null);
        return;
      }
      if (event.key !== "Tab" || !eventDialogRef.current) return;
      const focusable = Array.from(
        eventDialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      eventTriggerRef.current?.focus();
    };
  }, [selectedEventId]);

  useEffect(() => {
    if (lightboxImage) lightboxButtonRef.current?.focus();
  }, [lightboxImage]);

  const filteredArchive = useMemo(
    () =>
      archive.filter(
        (a) =>
          filter === "ALL" ||
          a.year === filter ||
          a.category.toUpperCase() === filter
      ),
    [filter]
  );

  return (
    <main className="main-wrapper">
      <LoadingScreen />
      <Cursor />
      <Motion />
      <Navigation />

      {/* Hero Section */}
      <section className="hero" id="home">
        {/* Top Kicker */}
        <div className="hero-kicker">
          <span>01 — ENTREPRENEURSHIP DEVELOPMENT CELL</span>
          <span className="hero-kicker-est">DCSE · SRM VADAPALANI</span>
        </div>

        {/* Cosmic 3D-Style Orb & Art */}
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orb-core" />
          <i className="hero-satellite sat-1" />
          <b className="hero-satellite sat-2" />
        </div>

        {/* Main Headline */}
        <div className="hero-statement">
          <p>TURN</p>
          <p>IDEAS</p>
          <p>
            INTO <em>IMPACT.</em>
          </p>
        </div>

        {/* Floating Hero Info Card with Official Rocket Logo */}
        <aside className="hero-note">
          <div className="hero-note-brand">
            <Image
              src="/branding/edc-logo-transparent.png"
              alt="EDC Logo"
              width={42}
              height={42}
              className="hero-note-rocket"
            />
            <div>
              <strong>EDC</strong>
              <small>SRM VDP</small>
            </div>
          </div>
          <span>
            ENTREPRENEURSHIP<br />
            INNOVATION<br />
            LEADERSHIP
          </span>
          <div className="hero-note-pill">
            <Sparkles size={11} />
            <span>EST. 2024</span>
          </div>
        </aside>

        {/* Scroll Indicator */}
        <a className="scroll" href="#about">
          SCROLL TO EXPLORE <ArrowDown size={14} />
        </a>

        {/* Coordinates Footer */}
        <div className="hero-foot">
          13°04&apos;N / 80°16&apos;E <span>IDEAS NEED ROOM TO EXPAND.</span>
        </div>
      </section>

      {/* About Section */}
      <section className="about section" id="about">
        <span className="section-number">01</span>
        <div className="about-title reveal">
          WE DON&apos;T<br />
          JUST TALK<br />
          ABOUT<br />
          <em>ENTREPRENEURSHIP.</em>
        </div>
        <div className="about-copy reveal">
          <span className="line" />
          <p>
            We are a student-led engine for innovators willing to see the world
            differently—and bold enough to build something that lasts.
          </p>
          <h3>
            WE BUILD<br />
            <i>AROUND IT.</i>
          </h3>
          <a href="#initiatives">
            OUR APPROACH <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="ecosystem section">
        <header>
          <span className="section-kicker">02 — ECOSYSTEM</span>
          <h2>
            THE EDC<br />
            <em>ECOSYSTEM</em>
          </h2>
        </header>
        <div className="system">
          <div className="system-list">
            {ecosystem.map((e, i) => (
              <button
                className={node === i ? "active" : ""}
                onMouseEnter={() => setNode(i)}
                onFocus={() => setNode(i)}
                onClick={() => setNode(i)}
                key={e.id}
              >
                <b>0{i + 1}</b>
                <span>{e.name}</span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
          <div className="system-view">
            <span>ACTIVE MODULE / 0{node + 1}</span>
            <div className="orb" aria-hidden="true">
              <i />
              <i />
              <i />
              <Image
                src="/branding/edc-logo-transparent.png"
                alt="EDC Orb Logo"
                width={36}
                height={36}
                className="orb-logo"
              />
            </div>
            <h3>{ecosystem[node].name}</h3>
            <p>{ecosystem[node].copy}</p>
          </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="initiatives section" id="initiatives">
        <header>
          <span className="section-kicker">03 — INITIATIVES</span>
          <h2>
            WHAT WE<br />
            <em>BUILD</em>
          </h2>
          <p>Multiple paths in. One shared commitment: make progress matter.</p>
        </header>
        <div className="initiative-grid">
          {initiatives.map((x, i) => (
            <article
              className={`initiative ${x.shape.replace("red", "blue-glow")} reveal`}
              key={x.id}
            >
              <div className="init-top">
                <span>{x.tag}</span>
                <ArrowUpRight size={18} className="init-arrow" />
              </div>
              <h3>
                {x.title.split("\n").map((line, lineIndex) => (
                  <span
                    className="initiative-line"
                    key={`${x.id}-${lineIndex}`}
                  >
                    {line}
                    {lineIndex < x.title.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </h3>
              <p>{x.copy}</p>
              <div className="card-wire">0{i + 1}</div>
            </article>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="impact">
        <span className="section-kicker">04 — THE NUMBERS</span>
        <div className="impact-grid">
          {stats.map((s) => (
            <article key={s.id} className="impact-card reveal">
              <strong>{s.value}</strong>
              <p>{s.label}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Events Section */}
      <section className="events section" id="events">
        <header>
          <span className="section-kicker">05 — EVENTS</span>
          <h2>
            EVENTS<br />
            THAT <em>MOVE</em><br />
            PEOPLE.
          </h2>
          <p>EXPLORE THE FLAGSHIP EVENT →</p>
        </header>
        <div className="event-track">
          {events.map((event) => (
            <button
              className="event-card"
              key={event.id}
              onClick={(e) => {
                eventTriggerRef.current = e.currentTarget;
                setSelectedEventId(event.id);
              }}
              aria-haspopup="dialog"
              aria-label={`Explore ${event.title}`}
            >
              <span className="event-image">
                <Image src={event.coverImage} alt={`${event.title} official event artwork`} fill sizes="(max-width: 700px) 90vw, 560px" />
                <span className="event-image-shade" />
                <span className="event-image-caption"><b>{event.brandTitle}</b><small>{event.subtitle.toUpperCase()} · {event.year}</small></span>
              </span>
              <span className="event-card-meta">{event.category} · {event.year}</span>
              <span className="event-card-title">{event.title}</span>
              <span className="event-card-copy">{event.description}</span>
              <span className="event-card-action">VIEW EVENT <ArrowUpRight size={15} /></span>
            </button>
          ))}
        </div>
      </section>

      {selectedEvent && (
        <div className="event-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedEventId(null);
        }}>
          <div className="event-modal" role="dialog" aria-modal="true" aria-labelledby="event-modal-title" tabIndex={-1} ref={eventDialogRef}>
            <button className="event-modal-close" onClick={() => setSelectedEventId(null)} aria-label="Close event details"><X size={20} /></button>
            <div className="event-modal-scroll">
              <div className="event-modal-kicker">EVENT / {selectedEvent.year} <span>FLAGSHIP EVENT</span></div>
              <h2 className="event-modal-wordmark">{selectedEvent.brandTitle}<small>{selectedEvent.subtitle.toUpperCase()}</small></h2>
              <button className="event-modal-cover" onClick={() => setLightboxImage(selectedEvent.coverImage)} aria-label="View event artwork larger">
                <Image src={selectedEvent.coverImage} alt="Venturefest 2026 Root to Shoot official artwork" fill sizes="(max-width: 700px) 100vw, 1000px" priority />
              </button>
              <h3 id="event-modal-title">{selectedEvent.title}</h3>
              <p className="event-modal-description">{selectedEvent.description}</p>
              <section className="event-gallery" aria-label="Event photo gallery">
                <div><span>GALLERY</span><small>EVENT PHOTOGRAPHS</small></div>
                {selectedEvent.gallery.length ? (
                  <div className="event-gallery-grid">
                    {selectedEvent.gallery.map((image) => (
                      <button key={image} onClick={() => setLightboxImage(image)} aria-label="View event photo larger">
                        <Image src={image} alt="Venturefest event photograph" fill sizes="(max-width: 700px) 45vw, 300px" />
                      </button>
                    ))}
                  </div>
                ) : <p className="event-gallery-placeholder">Event photographs will be added here when available.</p>}
              </section>
              <a className="button event-website" href={selectedEvent.externalUrl} target="_blank" rel="noopener noreferrer">
                VISIT VENTUREFEST WEBSITE <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          {lightboxImage && <button ref={lightboxButtonRef} className="event-lightbox" onClick={() => setLightboxImage(null)} aria-label="Close enlarged image"><Image src={lightboxImage} alt="Enlarged Venturefest artwork" fill sizes="100vw" /><span>CLICK TO CLOSE</span></button>}
        </div>
      )}

      {/* Team / BOD Section */}
      <TeamSection />

      {/* Archive Section */}
      <section className="archive section" id="archive">
        <header>
          <span className="section-kicker">08 — DIGITAL LIBRARY</span>
          <h2>
            THE <em>ARCHIVE</em>
          </h2>
          <p>
            A living record of the experiments, summits, and publications that
            fuel our journey.
          </p>
        </header>
        <div className="filters" role="tablist">
          {["ALL", "2026", "2025", "2024", "EVENTS", "PUBLICATIONS"].map(
            (f) => (
              <button
                onClick={() => setFilter(f)}
                className={filter === f ? "selected" : ""}
                key={f}
                role="tab"
                aria-selected={filter === f}
              >
                {f}
              </button>
            )
          )}
        </div>
        <div className="archive-grid">
          {filteredArchive.map((a, i) => (
            <article key={a.id} className="archive-card">
              <div className={`archive-thumb t${i % 6}`}>
                <span>{a.year}</span>
              </div>
              <small>
                {a.category} / {a.type}
              </small>
              <h3>{a.title}</h3>
              <a href="#contact">
                OPEN <ArrowUpRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Ledger Section */}
      <section className="ledger section">
        <header>
          <span className="section-kicker">09 — RECORDS</span>
          <h2>
            EDC <em>LEDGER</em>
          </h2>
        </header>
        <div>
          {ledger.map((x) => (
            <article className="reveal" key={x[0] + x[1]}>
              <b>{x[0]}</b>
              <div>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </div>
              <Plus size={18} />
            </article>
          ))}
        </div>
      </section>

      {/* Voices Testimonial */}
      <section className="voices section">
        <span className="section-kicker">10 — TESTIMONIAL</span>
        <h2>
          “EDC didn&apos;t just give me a platform to pitch. It gave me the
          framework, the peers, and the courage to build a venture that
          mattered.”
        </h2>
        <p>STUDENT FOUNDER · SRM VADAPALANI DCSE</p>
        <div aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <span className="section-kicker">11 — START HERE</span>
        <h2>
          HAVE AN IDEA?<br />
          <em>BUILD IT</em><br />
          WITH US.
        </h2>
        <div>
          <a className="button" href="mailto:hello@edc.edu">
            JOIN EDC <ArrowUpRight size={16} />
          </a>
          <a className="text-link" href="mailto:hello@edc.edu">
            PARTNER WITH US <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* Footer with EDC Rocket Logo */}
      <footer>
        <div className="footer-brand">
          <div className="footer-brand-title">
            <Image
              src="/branding/edc-logo-transparent.png"
              alt="EDC Rocket Logo"
              width={38}
              height={38}
              className="footer-logo"
            />
            <span>EDC<b>.</b></span>
          </div>
          <p>ENTREPRENEURSHIP DEVELOPMENT CELL · SRM VADAPALANI</p>
        </div>
        <div>
          <span className="footer-col-title">NAVIGATION</span>
          <a href="#about">ABOUT</a>
          <a href="#initiatives">INITIATIVES</a>
          <a href="#events">EVENTS</a>
        </div>
        <div>
          <span className="footer-col-title">DISCOVER</span>
          <a href="#team">BOD TEAM</a>
          <a href="#archive">ARCHIVE</a>
          <a
            href="https://venturefest.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            VENTUREFEST &apos;26 ↗
          </a>
        </div>
        <div>
          <span className="footer-col-title">CONNECT</span>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            INSTAGRAM
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LINKEDIN
          </a>
          <a href="mailto:hello@edc.edu">EMAIL</a>
        </div>
        <small>
          © 2026 ENTREPRENEURSHIP DEVELOPMENT CELL (EDC) · SRM INSTITUTE OF SCIENCE &amp; TECHNOLOGY, VADAPALANI. ALL RIGHTS RESERVED.
          <i />
        </small>
      </footer>
    </main>
  );
}
