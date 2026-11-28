import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./responsive-images.css";
import { REDBOX, SOCIAL_LINKS } from "./data/brand.js";
import { CAMPAIGNS, LOOKBOOK_ITEMS } from "./data/editorial.js";

const LOGO_SRC = "/assets/logo/logo-lockup.png";

const collections = [
  {
    number: "01",
    name: "SHORT SLEEVE",
    description: "Easy tees for every day.",
    image: "/assets/images/short-sleeve.jpg",
  },
  {
    number: "02",
    name: "LONG SLEEVE",
    description: "Light layers for cool days.",
    image: "/assets/images/long-sleeve.jpg",
  },
  {
    number: "03",
    name: "POLO",
    description: "Clean collars, everyday comfort.",
    image: "/assets/images/polo.jpg",
  },
  {
    number: "04",
    name: "PANTS",
    description: "Made for moving and exploring.",
    image: "/assets/images/pants.jpg",
  },
  {
    number: "05",
    name: "COLLECTIONS",
    description: "Discover the latest REDBOX series.",
    image: "/assets/images/collections.jpg",
  },
];

function ShopLink({ className, children, label, onClick, cursorLabel }) {
  const magneticRef = useMagnetic();

  return (
    <a
      className={`magnetic-button ${className}`}
      ref={magneticRef}
      href={REDBOX.shopee}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label || undefined}
      onClick={onClick}
      data-magnetic
      data-cursor-label={cursorLabel}
    >
      {children}
    </a>
  );
}

function useMagnetic() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!element || !hasFinePointer || reduceMotion) return undefined;

    let frame = 0;
    const move = (event) => {
      const bounds = element.getBoundingClientRect();
      const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
      const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        element.style.setProperty("--magnetic-x", `${offsetX}px`);
        element.style.setProperty("--magnetic-y", `${offsetY}px`);
      });
    };
    const reset = () => {
      window.cancelAnimationFrame(frame);
      element.style.setProperty("--magnetic-x", "0px");
      element.style.setProperty("--magnetic-y", "0px");
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    return () => {
      window.cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.style.removeProperty("--magnetic-x");
      element.style.removeProperty("--magnetic-y");
    };
  }, []);

  return ref;
}

function SocialIcon({ name }) {
  const paths = {
    whatsapp: (
      <>
        <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z" />
        <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.3-.9 1.7-.6.4-1.3.6-2.1.4-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.3-2.3-3.3-.3-1 .1-2.1.5-2.7Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    tiktok: (
      <path d="M14 3h3c.2 2.1 1.4 3.5 4 3.7v3.1a9 9 0 0 1-4-1.2v6.2a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.1.1v3.3a3 3 0 1 0 1.9 2.8V3Z" />
    ),
    facebook: (
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
    ),
  };

  return (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [loading, setLoading] = useState(() => document.readyState !== "complete");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const heroRef = useRef(null);
  const heroLinkRef = useMagnetic();
  const backToTopRef = useMagnetic();
  const customCursorRef = useRef(null);
  const closeLightboxRef = useRef(null);
  const lightboxTriggerRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen || lightboxIndex !== null);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen, lightboxIndex]);

  useEffect(() => {
    if (!loading) return undefined;

    let hideTimeout = window.setTimeout(() => setLoading(false), 1100);
    const hideAfterLoad = () => {
      window.clearTimeout(hideTimeout);
      hideTimeout = window.setTimeout(() => setLoading(false), 350);
    };

    if (document.readyState === "complete") {
      hideAfterLoad();
    } else {
      window.addEventListener("load", hideAfterLoad, { once: true });
    }

    return () => {
      window.clearTimeout(hideTimeout);
      window.removeEventListener("load", hideAfterLoad);
    };
  }, [loading]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = ["home", "collection", "lookbook", "campaign", "story", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length) {
          const currentSection = visibleSections.sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio,
          )[0];
          setActiveSection(currentSection.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.3] },
    );

    sections.forEach((section) => sectionObserver.observe(section));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setHeaderScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 600);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !hasFinePointer || reduceMotion) return undefined;

    let scrollFrame = 0;
    let pointerFrame = 0;
    let latestPointer;
    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      latestPointer = event;
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        const bounds = hero.getBoundingClientRect();
        const x = (latestPointer.clientX - bounds.left) / bounds.width - 0.5;
        const y = (latestPointer.clientY - bounds.top) / bounds.height - 0.5;
        hero.style.setProperty("--hero-pointer-x", `${x * -10}px`);
        hero.style.setProperty("--hero-pointer-y", `${y * -8}px`);
        hero.style.setProperty("--hero-overlay-opacity", `${0.92 + Math.abs(x) * 0.12}`);
      });
    };
    const moveOnScroll = () => {
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(() => {
        hero.style.setProperty("--hero-scroll-y", `${Math.min(window.scrollY, 500) * 0.045}px`);
      });
    };
    const reset = () => {
      window.cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      hero.style.setProperty("--hero-pointer-x", "0px");
      hero.style.setProperty("--hero-pointer-y", "0px");
      hero.style.setProperty("--hero-overlay-opacity", "1");
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", moveOnScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(pointerFrame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", moveOnScroll);
    };
  }, []);

  useEffect(() => {
    const campaign = document.querySelector(".campaign");
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!campaign || !hasFinePointer || reduceMotion) return undefined;

    let frame = 0;
    const updateParallax = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bounds = campaign.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        const offset = (bounds.top - window.innerHeight / 2) * -0.035;
        campaign.style.setProperty("--campaign-parallax-y", `${Math.max(-24, Math.min(24, offset))}px`);
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      campaign.style.removeProperty("--campaign-parallax-y");
    };
  }, []);

  useEffect(() => {
    const cursor = customCursorRef.current;
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cursor || !hasFinePointer || reduceMotion) return undefined;

    document.body.classList.add("has-custom-cursor");
    let frame = 0;
    let latestEvent;
    let activeCollection = null;
    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      latestEvent = event;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const { clientX, clientY } = latestEvent;
        cursor.style.setProperty("--cursor-x", `${clientX}px`);
        cursor.style.setProperty("--cursor-y", `${clientY}px`);

        const hoveredElement = document.elementFromPoint(clientX, clientY);
        const labeledTarget = hoveredElement?.closest("[data-cursor-label]");
        const label = labeledTarget?.dataset.cursorLabel || "";
        cursor.dataset.label = label;
        cursor.classList.toggle("has-label", Boolean(label));
        const labelElement = cursor.querySelector(".custom-cursor-label");
        if (labelElement) labelElement.textContent = label;
        cursor.classList.toggle(
          "is-hidden",
          Boolean(hoveredElement?.closest("input, textarea, select, [contenteditable='true']")),
        );

        const collection = hoveredElement?.closest(".collection-item");
        if (activeCollection && activeCollection !== collection) {
          activeCollection.style.removeProperty("--card-pointer-x");
          activeCollection.style.removeProperty("--card-pointer-y");
        }
        activeCollection = collection;
        if (collection) {
          const bounds = collection.getBoundingClientRect();
          const x = (clientX - bounds.left - bounds.width / 2) / bounds.width;
          const y = (clientY - bounds.top - bounds.height / 2) / bounds.height;
          collection.style.setProperty("--card-pointer-x", `${x * -5}px`);
          collection.style.setProperty("--card-pointer-y", `${y * -5}px`);
        }
      });
    };
    const leave = (event) => {
      if (event.relatedTarget) return;
      cursor.classList.add("is-hidden");
      cursor.classList.remove("has-label");
      activeCollection?.style.removeProperty("--card-pointer-x");
      activeCollection?.style.removeProperty("--card-pointer-y");
      activeCollection = null;
    };
    const enter = () => cursor.classList.remove("is-hidden");

    document.addEventListener("pointermove", move);
    document.addEventListener("mouseout", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      document.removeEventListener("mouseenter", enter);
      document.body.classList.remove("has-custom-cursor");
      activeCollection?.style.removeProperty("--card-pointer-x");
      activeCollection?.style.removeProperty("--card-pointer-y");
    };
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((target) => target.classList.add("is-revealed"));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.05 },
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    closeLightboxRef.current?.focus();
    const handleLightboxKeys = (event) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight" && LOOKBOOK_ITEMS.length > 1) {
        setLightboxIndex((index) => (index + 1) % LOOKBOOK_ITEMS.length);
      }
      if (event.key === "ArrowLeft" && LOOKBOOK_ITEMS.length > 1) {
        setLightboxIndex((index) => (index - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length);
      }
      if (event.key === "Tab") {
        const dialog = closeLightboxRef.current?.closest(".lightbox");
        const focusable = dialog?.querySelectorAll("button:not(:disabled)");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleLightboxKeys);
    return () => {
      window.removeEventListener("keydown", handleLightboxKeys);
      lightboxTriggerRef.current?.focus();
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const hideMissingImage = (event) => {
    event.currentTarget.style.display = "none";
  };
  const moveLightbox = (direction) => {
    setLightboxIndex(
      (index) => (index + direction + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length,
    );
  };
  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (LOOKBOOK_ITEMS.length > 1 && Math.abs(distance) > 48) {
      moveLightbox(distance < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };
  const currentLookbookItem = lightboxIndex === null ? null : LOOKBOOK_ITEMS[lightboxIndex];

  return (
    <>
      {loading && (
        <div className="loading-screen" aria-label="Loading REDBOX" role="status">
          <span className="loading-logo">
            <img src={LOGO_SRC} alt="" />
          </span>
          <span className="loading-line" />
        </div>
      )}

      <div className="announcement-bar">
        <span>MADE TO BE YOU.</span>
        <span>YOUTH FASHION · EST. {REDBOX.established}</span>
      </div>

      <header className={`site-header ${headerScrolled ? "is-scrolled" : ""}`}>
        <a className="brand-logo" href="#home" aria-label="REDBOX Official home" onClick={closeMenu}>
          <img src={LOGO_SRC} alt="" />
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        {menuOpen && (
          <button
            className="mobile-menu-backdrop"
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />
        )}

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          {[
            ["home", "HOME"],
            ["collection", "COLLECTION"],
            ["lookbook", "LOOKBOOK"],
            ["campaign", "CAMPAIGN"],
            ["about", "ABOUT"],
            ["contact", "CONTACT"],
          ].map(([id, label]) => (
            <a
              className={
                activeSection === id || (id === "about" && activeSection === "story")
                  ? "is-active"
                  : ""
              }
              aria-current={
                activeSection === id || (id === "about" && activeSection === "story")
                  ? "location"
                  : undefined
              }
              href={`#${id}`}
              key={id}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <ShopLink
            className="mobile-nav-shop"
            label="Shop REDBOX Official on Shopee"
            onClick={closeMenu}
          >
            ONLINE STORE ↗
          </ShopLink>
          <a
            className="mobile-nav-whatsapp"
            href={REDBOX.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            WHATSAPP ↗
          </a>
        </nav>

        <ShopLink className="header-shop" label="Shop REDBOX Official on Shopee">
          SHOP ONLINE <span aria-hidden="true">↗</span>
        </ShopLink>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title" ref={heroRef}>
          <img
            className="hero-image"
            src="/assets/images/hero.jpg"
            alt="REDBOX youth fashion campaign"
            fetchPriority="high"
            onError={hideMissingImage}
          />
          <div className="hero-shade" />

          <div className="hero-topline">
            <span>YOUTH FASHION LABEL</span>
            <span>EST. {REDBOX.established} — {REDBOX.country.toUpperCase()}</span>
          </div>

          <div className="hero-copy">
            <p className="hero-kicker">Built for movement. Made for expression.</p>
            <h1 id="hero-title">
              <span className="hero-line">MADE TO</span>
              <span className="hero-line hero-line-accent">BE YOU.</span>
            </h1>
            <a className="hero-link magnetic-button" href="#collection" ref={heroLinkRef} data-magnetic>
                SHOP COLLECTION <span aria-hidden="true">↗</span>
            </a>
          </div>

          <a className="hero-scroll" href="#about" aria-label="Scroll to brand introduction">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>

          <div className="hero-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="redbox-stamp-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <circle cx="60" cy="60" r="31" />
              <text>
                <textPath href="#redbox-stamp-path">REDBOX · YOUTH FASHION · EST. 2021 · </textPath>
              </text>
              <text className="stamp-center" x="60" y="68" textAnchor="middle">R</text>
            </svg>
          </div>

          <div className="hero-bottomline">
            <span>REDBOX OFFICIAL</span>
            <span>{REDBOX.audience.toUpperCase()}</span>
          </div>
        </section>

        <section className="intro" id="about" aria-labelledby="intro-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>01 / ABOUT REDBOX</span>
            <span>OUR IDENTITY</span>
          </div>

          <div className="intro-main">
            <h2 id="intro-title">A GENERATION<br /><span>WITHOUT LIMITS.</span></h2>
            <div className="intro-description">
              <p>
                REDBOX is a youth fashion label built around confidence, creativity, and
                individuality. Since 2021, we have created styles for a generation that moves
                differently, thinks freely, and expresses itself without boundaries.
              </p>
              <a className="text-link" href="#story">
                OUR PHILOSOPHY <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <figure className="intro-visual">
            <img
              src="/assets/images/hero.jpg"
              alt="REDBOX youth fashion editorial"
              loading="lazy"
              onError={hideMissingImage}
            />
            <figcaption>
              <span>REDBOX / INDONESIA</span>
              <span>EST. {REDBOX.established}</span>
            </figcaption>
          </figure>
        </section>

        <section className="collection" id="collection" aria-labelledby="collection-title" data-reveal data-animation="fade-left">
          <div className="collection-heading">
            <div>
              <span className="section-label">02 / THE COLLECTION</span>
              <h2 id="collection-title">DAILY UNIFORM.</h2>
            </div>
            <p>Pieces made to move, play, explore, and express.</p>
          </div>

          <div className="collection-list">
            {collections.map((item) => (
              <ShopLink
                className="collection-item"
                label={`Shop ${item.name} at REDBOX Official on Shopee`}
                cursorLabel="VIEW"
                key={item.number}
              >
                <div className="collection-photo">
                  <img
                    src={item.image}
                    alt={`REDBOX ${item.name.toLowerCase()} collection`}
                    loading="lazy"
                    onError={hideMissingImage}
                  />
                  <span className="photo-number">{item.number}</span>
                  <span className="photo-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="collection-meta">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span>SHOP NOW ↗</span>
                </div>
              </ShopLink>
            ))}
          </div>
        </section>

        <section className="lookbook-section" id="lookbook" aria-labelledby="lookbook-title" data-reveal data-animation="fade-up">
          <div className="editorial-section-heading">
            <div>
              <span className="section-label">03 / VISUAL JOURNAL</span>
              <h2 id="lookbook-title">LOOKBOOK<span>.</span></h2>
            </div>
            <p>REDBOX through the lens.</p>
          </div>

          {LOOKBOOK_ITEMS.length ? (
            <div className="lookbook-grid">
              {LOOKBOOK_ITEMS.map((item, index) => (
                <button
                  className={`lookbook-item ${item.layout === "landscape" ? "is-landscape" : ""}`}
                  key={item.image}
                  type="button"
                  data-cursor-label="EXPLORE"
                  aria-label={`Open lookbook image ${item.number || String(index + 1).padStart(2, "0")}`}
                  onClick={(event) => {
                    lightboxTriggerRef.current = event.currentTarget;
                    setLightboxIndex(index);
                  }}
                >
                  <span className="lookbook-image">
                    <img src={item.image} alt={item.alt} loading="lazy" onError={hideMissingImage} />
                    <span className="lookbook-image-mark" aria-hidden="true">↗</span>
                  </span>
                  <span className="lookbook-caption">
                    <span>{item.number || String(index + 1).padStart(2, "0")}</span>
                    <span>{item.caption}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="editorial-empty lookbook-empty">
              <span className="empty-index">RB / 001</span>
              <span className="empty-wordmark" aria-hidden="true">REDBOX</span>
              <div>
                <span className="section-label">THE VISUAL JOURNAL</span>
                <p>Official REDBOX lookbook photography will appear here when available.</p>
              </div>
              <span className="empty-note">LOOKBOOK ASSETS · LOCAL FILES</span>
            </div>
          )}
        </section>

        <section className="archive-section" id="campaign" aria-labelledby="campaign-title" data-reveal data-animation="scale">
          <div className="editorial-section-heading">
            <div>
              <span className="section-label">04 / CAMPAIGN ARCHIVE</span>
              <h2 id="campaign-title">BEYOND THE <span>ORDINARY.</span></h2>
            </div>
            <p>Visual stories from REDBOX.</p>
          </div>

          {CAMPAIGNS.length ? (
            <>
              <article className="featured-campaign">
                <img
                  src={CAMPAIGNS[0].image}
                  alt={CAMPAIGNS[0].imageAlt}
                  loading="lazy"
                  onError={hideMissingImage}
                />
                <div className="featured-campaign-shade" />
                <div className="featured-campaign-copy">
                  <span>{CAMPAIGNS[0].year}</span>
                  <h3>{CAMPAIGNS[0].title}</h3>
                  <p>{CAMPAIGNS[0].description}</p>
                </div>
              </article>
              {CAMPAIGNS.length > 1 && (
                <div className="campaign-grid">
                  {CAMPAIGNS.slice(1).map((campaign) => (
                    <article className="campaign-archive-item" key={`${campaign.year}-${campaign.title}`}>
                      <img
                        src={campaign.image}
                        alt={campaign.imageAlt}
                        loading="lazy"
                        onError={hideMissingImage}
                      />
                      <span>{campaign.year}</span>
                      <h3>{campaign.title}</h3>
                      <p>{campaign.description}</p>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="editorial-empty campaign-empty">
              <span className="empty-index">CAMPAIGN / ARCHIVE</span>
              <div className="campaign-empty-title">STORIES<br />TO COME.</div>
              <p>Official campaign imagery and details will be added when REDBOX assets are available.</p>
              <span className="empty-note">CAMPAIGN ASSETS · LOCAL FILES</span>
            </div>
          )}
        </section>

        <section className="campaign" id="story" aria-labelledby="story-title" data-reveal data-animation="clip">
          <img
            src="/assets/images/about.jpg"
            alt="REDBOX brand story"
            loading="lazy"
            onError={hideMissingImage}
          />
          <div className="campaign-overlay" />
          <div className="campaign-content">
            <span className="section-label">05 / THE REDBOX PHILOSOPHY</span>
            <h2 id="story-title">
              NOT HERE TO FIT IN.<br />
              <span>HERE TO BE</span><br />
              YOURSELF.
            </h2>
            <p>
              Established in {REDBOX.established}, REDBOX creates fashion for kids and teens.
              We believe in individuality, confidence, creativity, and the freedom to express
              yourself in everyday life.
            </p>
          </div>
          <span className="campaign-caption">{REDBOX.officialName} — SINCE {REDBOX.established}</span>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>06 / CONTACT</span>
            <span>WE&apos;RE HERE TO HELP</span>
          </div>
          <div className="contact-content">
            <div className="contact-intro">
              <h2 id="contact-title">LET&apos;S <span>CONNECT.</span></h2>
              <p>Have a question about REDBOX? We&apos;re here to help.</p>
              <ShopLink className="shop-link" label="Visit REDBOX Official store on Shopee">
                VISIT OUR STORE <span aria-hidden="true">↗</span>
              </ShopLink>
            </div>
            <div className="contact-links" aria-label="Official contact and social media">
              {SOCIAL_LINKS.map((link) => (
                <a
                  className="contact-link"
                  href={link.href}
                  key={link.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.name}: ${link.username}`}
                >
                  <span className="contact-link-icon"><SocialIcon name={link.icon} /></span>
                  <span className="contact-link-copy">
                    <span>{link.name}</span>
                    <span>{link.username}</span>
                  </span>
                  <span className="contact-link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
              <ShopLink className="contact-link" label={`Shopee official store ${REDBOX.shopeeName}`}>
                <span className="contact-link-icon shop-icon" aria-hidden="true">R</span>
                <span className="contact-link-copy">
                  <span>Shopee Official Store</span>
                  <span>{REDBOX.shopeeName}</span>
                </span>
                <span className="contact-link-arrow" aria-hidden="true">↗</span>
              </ShopLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="footer-logo" href="#home" aria-label="Back to REDBOX home">
            <img src={LOGO_SRC} alt="" />
          </a>
          <div className="footer-brand-copy">
            <p>Youth Fashion Brand</p>
            <span>{REDBOX.officialName}</span>
            <span>EST. {REDBOX.established} · {REDBOX.country}</span>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#lookbook">LOOKBOOK</a>
          <a href="#campaign">CAMPAIGN</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
          <ShopLink className="footer-shop" label="Visit REDBOX Official Shopee store">SHOPEE ↗</ShopLink>
        </nav>

        <nav className="footer-socials" aria-label="Official social media">
          {SOCIAL_LINKS.map((link) => (
            <a
              className="footer-social-link"
              href={link.href}
              key={link.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.name}: ${link.username}`}
            >
              <SocialIcon name={link.icon} />
              <span>{link.name}</span>
            </a>
          ))}
        </nav>

        <div className="footer-bottom">
          <span>{REDBOX.officialName}</span>
          <span>© {REDBOX.copyrightYear} {REDBOX.officialName}. ALL RIGHTS RESERVED.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {currentLookbookItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Lookbook image viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close image viewer"
            ref={closeLightboxRef}
            onClick={() => setLightboxIndex(null)}
          >
            <span aria-hidden="true">×</span>
          </button>
          {LOOKBOOK_ITEMS.length > 1 && (
            <button
              className="lightbox-control lightbox-previous"
              type="button"
              aria-label="Previous lookbook image"
              onClick={() => moveLightbox(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
          <div className="lightbox-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <img src={currentLookbookItem.image} alt={currentLookbookItem.alt} />
            <p>{currentLookbookItem.caption}</p>
            <span className="lightbox-counter">
              {String(lightboxIndex + 1).padStart(2, "0")} / {String(LOOKBOOK_ITEMS.length).padStart(2, "0")}
            </span>
          </div>
          {LOOKBOOK_ITEMS.length > 1 && (
            <button
              className="lightbox-control lightbox-next"
              type="button"
              aria-label="Next lookbook image"
              onClick={() => moveLightbox(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}

      <button
        className={`back-to-top ${showBackToTop ? "is-visible" : ""}`}
        type="button"
        ref={backToTopRef}
        data-magnetic
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        tabIndex={showBackToTop ? 0 : -1}
      >
        ↑
      </button>
      <div className="custom-cursor" ref={customCursorRef} aria-hidden="true">
        <span className="custom-cursor-dot" />
        <span className="custom-cursor-ring">
          <span className="custom-cursor-label" />
        </span>
      </div>
    </>
  );
}

export default App;
