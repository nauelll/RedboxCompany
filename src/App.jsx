import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./redesign-v2.css";
import "./responsive-images.css";
import { REDBOX, SOCIAL_LINKS } from "./data/brand.js";
import { CAMPAIGNS, LOOKBOOK_ITEMS } from "./data/editorial.js";

const LOGO_SRC = "/assets/logo/logo-lockup.png";

const SIZE_GUIDES = [
  { title: "T-SHIRT ANAK TANGGUNG", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB"], rows: [["M","9–11 th","33–38","44","57"],["L","11–13 th","38–43","46","61"],["XL","13–15 th","43–48","48","65"],["XXL","15–17 th","48–53","50","69"]] },
  { title: "T-SHIRT ANAK TANGGUNG SEMI OVERSIZE", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB"], rows: [["M","9–11 th","33–38","46","57"],["L","11–13 th","38–43","48","61"],["XL","13–15 th","43–48","50","65"],["XXL","15–17 th","48–53","52","69"]] },
  { title: "T-SHIRT TANGAN PANJANG", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB", "PJT"], rows: [["M","9–11 th","33–38","44","57","53"],["L","11–13 th","38–43","46","61","55"],["XL","13–15 th","43–48","48","65","57"],["XXL","15–17 th","48–53","50","69","59"]] },
  { title: "KEMEJA ANAK TANGGUNG", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB", "PJT"], rows: [["M","9–11 th","33–38","44","57","53"],["L","11–13 th","38–43","46","61","55"],["XL","13–15 th","43–48","48","65","57"],["XXL","15–17 th","48–53","50","69","59"]] },
  { title: "SWEATER HOODIE", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB", "PJT"], rows: [["M","9–11 th","33–38","46","58","51"],["L","11–13 th","38–43","48","60","53"],["XL","13–15 th","43–48","50","63","55"],["XXL","15–17 th","48–53","52","66","58"]] },
  { title: "JACKET", columns: ["Size", "Usia", "BB (kg)", "LD", "PJB", "PJT"], rows: [["M","9–11 th","33–38","48","58","49"],["L","11–13 th","38–43","50","61","52"],["XL","13–15 th","43–48","53","65","56"],["XXL","15–17 th","48–53","56","68","58"]] },
  { title: "CELANA PANJANG", columns: ["Size", "Usia", "BB (kg)", "LK", "LP", "PJ"], rows: [["M","9–11 th","33–38","64","26","80"],["L","11–13 th","38–43","66","27","84"],["XL","13–15 th","43–48","68","28","88"],["XXL","15–17 th","48–53","70","29","92"]] },
  { title: "CELANA PENDEK", columns: ["Size", "Usia", "BB (kg)", "LK", "LP", "PJ"], rows: [["M","9–11 th","33–38","64","26","43"],["L","11–13 th","38–43","66","27","44"],["XL","13–15 th","43–48","68","28","45"],["XXL","15–17 th","48–53","70","29","47"]] },
  { title: "CELANA SPORT PANJANG", columns: ["Size", "Usia", "BB (kg)", "LK", "LP", "PJ", "LB"], rows: [["M","9–11 th","–","60","22","92","26"],["L","11–13 th","–","62","23","94","28"],["XL","13–15 th","–","64","24","96","30"],["XXL","15–17 th","–","66","25","98","32"]] },
  { title: "CELANA SPORT PENDEK", columns: ["Size", "Usia", "BB (kg)", "LK", "LP", "PJ"], rows: [["M","9–11 th","–","60","48","52"],["L","11–13 th","–","62","50","54"],["XL","13–15 th","–","62","50","54"],["XXL","15–17 th","–","66","54","58"]] },
  { title: "CELANA JEANS", columns: ["Size", "Usia", "BB (kg)", "LP (Pinggang)", "PJ"], rows: [["M","9–11 th","33–38","70","90"],["L","11–13 th","38–43","72","92"],["XL","13–15 th","43–48","74","94"],["XXL","15–17 th","48–53","76","96"]] },
];


const collections = [
  {
    number: "01",
    name: "KAOS PENDEK",
    description: "Kaos nyaman untuk kegiatan sehari-hari.",
    image: "/assets/images/short-sleeve.jpg",
  },
  {
    number: "02",
    name: "KAOS PANJANG",
    description: "Nyaman dipakai saat cuaca sejuk.",
    image: "/assets/images/long-sleeve.jpg",
  },
  {
    number: "03",
    name: "KEMEJA POLO",
    description: "Tampilan rapi dengan kenyamanan sepanjang hari.",
    image: "/assets/images/polo.jpg",
  },
  {
    number: "04",
    name: "CELANA",
    description: "Nyaman untuk bergerak dan beraktivitas.",
    image: "/assets/images/pants.jpg",
  },
  {
    number: "05",
    name: "KOLEKSI TERBARU",
    description: "Lihat pilihan koleksi terbaru REDBOX.",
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

    const sections = ["home", "collection", "size-guide", "lookbook", "campaign", "story", "about", "why-redbox", "faq", "contact"]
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
        hero.style.setProperty("--hero-tilt-y", `${x * 3.2}deg`);
        hero.style.setProperty("--hero-tilt-x", `${y * -2.4}deg`);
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
      hero.style.setProperty("--hero-tilt-x", "0deg");
      hero.style.setProperty("--hero-tilt-y", "0deg");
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
          activeCollection.style.removeProperty("--card-rotate-x");
          activeCollection.style.removeProperty("--card-rotate-y");
        }
        activeCollection = collection;
        if (collection) {
          const bounds = collection.getBoundingClientRect();
          const x = (clientX - bounds.left - bounds.width / 2) / bounds.width;
          const y = (clientY - bounds.top - bounds.height / 2) / bounds.height;
          collection.style.setProperty("--card-pointer-x", `${x * -5}px`);
          collection.style.setProperty("--card-pointer-y", `${y * -5}px`);
          collection.style.setProperty("--card-rotate-y", `${x * 7}deg`);
          collection.style.setProperty("--card-rotate-x", `${y * -7}deg`);
        }
      });
    };
    const leave = (event) => {
      if (event.relatedTarget) return;
      cursor.classList.add("is-hidden");
      cursor.classList.remove("has-label");
      activeCollection?.style.removeProperty("--card-pointer-x");
      activeCollection?.style.removeProperty("--card-pointer-y");
      activeCollection?.style.removeProperty("--card-rotate-x");
      activeCollection?.style.removeProperty("--card-rotate-y");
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
    const root = document.documentElement;
    const hero = heroRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    const updateDepth = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        root.style.setProperty("--page-scroll-progress", progress.toFixed(4));
        if (hero) {
          const bounds = hero.getBoundingClientRect();
          const visibility = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
          hero.style.setProperty("--hero-depth-progress", visibility.toFixed(4));
        }
      });
    };

    window.addEventListener("scroll", updateDepth, { passive: true });
    window.addEventListener("resize", updateDepth, { passive: true });
    updateDepth();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateDepth);
      window.removeEventListener("resize", updateDepth);
      root.style.removeProperty("--page-scroll-progress");
      hero?.style.removeProperty("--hero-depth-progress");
    };
  }, []);

  useEffect(() => {
    const staggerSelectors = [
      ".brand-fact",
      ".size-guide-card",
      ".lookbook-item",
      ".campaign-archive-item",
      ".why-card",
      ".faq-item",
      ".contact-link",
    ];
    const staggerTargets = document.querySelectorAll(staggerSelectors.join(", "));
    staggerTargets.forEach((target, index) => {
      target.setAttribute("data-scroll-reveal", "");
      target.style.setProperty("--scroll-reveal-delay", `${(index % 6) * 75}ms`);
    });

    const revealTargets = document.querySelectorAll("[data-reveal], [data-scroll-reveal]");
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
      { rootMargin: "0px 0px -56px 0px", threshold: 0.08 },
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
        <div className="loading-screen" aria-label="Memuat REDBOX" role="status">
          <span className="loading-logo">
            <img src={LOGO_SRC} alt="" />
          </span>
          <span className="loading-line" />
        </div>
      )}

      <div className="announcement-bar" role="region" aria-label="Informasi resmi REDBOX">
        <div className="announcement-track">
          <div className="announcement-group">
            <span className="announcement-brand">REDBOX OFFICIAL</span>
            <span>FASHION ANAK & REMAJA USIA 9–17 TAHUN</span>
            <span className="announcement-credit">© NAUELL TECH DEVELOPMENT WEB</span>
            <span className="announcement-separator" aria-hidden="true">✦</span>
          </div>
          <div className="announcement-group" aria-hidden="true">
            <span className="announcement-brand">REDBOX OFFICIAL</span>
            <span>FASHION ANAK & REMAJA USIA 9–17 TAHUN</span>
            <span className="announcement-credit">© NAUELL TECH DEVELOPMENT WEB</span>
            <span className="announcement-separator">✦</span>
          </div>
        </div>
      </div>

      <header className={`site-header ${headerScrolled ? "is-scrolled" : ""}`}>
        <a className="brand-logo" href="#home" aria-label="Beranda resmi REDBOX" onClick={closeMenu}>
          <img src={LOGO_SRC} alt="" />
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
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
            aria-label="Tutup menu navigasi"
            onClick={closeMenu}
          />
        )}

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          {[
            ["home", "BERANDA"],
            ["collection", "KOLEKSI"],
            ["size-guide", "SIZE GUIDE"],
            ["lookbook", "GALERI FOTO"],
            ["campaign", "PROMO"],
            ["about", "TENTANG"],
            ["why-redbox", "WHY REDBOX"],
            ["faq", "FAQ"],
            ["contact", "KONTAK"],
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
            label="Belanja di toko resmi REDBOX di Shopee"
            onClick={closeMenu}
          >
            BELANJA ONLINE ↗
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

        <ShopLink className="header-shop" label="Belanja di toko resmi REDBOX di Shopee">
          BELANJA ONLINE <span aria-hidden="true">↗</span>
        </ShopLink>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title" ref={heroRef}>
          <img
            className="hero-image"
            src="/assets/images/hero.jpg"
            alt="Foto kampanye koleksi pakaian REDBOX"
            fetchPriority="high"
            onError={hideMissingImage}
          />
          <div className="hero-shade" />

          <div className="hero-topline">
            <span>MEREK PAKAIAN ANAK & REMAJA</span>
            <span>EST. {REDBOX.established} — {REDBOX.country.toUpperCase()}</span>
          </div>

          <div className="hero-copy">
            <p className="hero-kicker">Nyaman bergerak. Bebas berekspresi.</p>
            <h1 id="hero-title">
              <span className="hero-line">BEBAS JADI</span>
              <span className="hero-line hero-line-accent">DIRIMU.</span>
            </h1>
            <p className="hero-description">
              Koleksi pakaian anak dan remaja usia 9–17 tahun untuk bergerak nyaman, tampil percaya diri, dan mengekspresikan gaya sendiri.
            </p>
            <a className="hero-link magnetic-button" href="#collection" ref={heroLinkRef} data-magnetic>
                LIHAT KOLEKSI <span aria-hidden="true">↗</span>
            </a>
          </div>

          <a className="hero-scroll" href="#about" aria-label="Gulir untuk mengenal REDBOX">
            <span>GULIR UNTUK MELIHAT</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>

          <div className="hero-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="redbox-stamp-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <circle cx="60" cy="60" r="31" />
              <text>
                <textPath href="#redbox-stamp-path">REDBOX · PAKAIAN ANAK & REMAJA · SEJAK 2021 · </textPath>
              </text>
              <text className="stamp-center" x="60" y="68" textAnchor="middle">R</text>
            </svg>
          </div>

          <div className="hero-bottomline">
            <span>REDBOX OFFICIAL</span>
            <span>{REDBOX.audience.toUpperCase()}</span>
          </div>
        </section>

        <section className="brand-facts" aria-label="Fakta REDBOX">
          <div className="brand-fact">
            <span className="brand-fact-value">09–17</span>
            <span className="brand-fact-label">USIA KAMI</span>
          </div>
          <div className="brand-fact">
            <span className="brand-fact-value">2021</span>
            <span className="brand-fact-label">ESTABLISHED</span>
          </div>
          <div className="brand-fact">
            <span className="brand-fact-value">BANDUNG</span>
            <span className="brand-fact-label">INDONESIA · PROUDLY LOCAL</span>
          </div>
          <div className="brand-fact">
            <span className="brand-fact-value">OFFICIAL</span>
            <span className="brand-fact-label">SHOPEE & TIKTOK SHOP</span>
          </div>
        </section>

        <section className="intro" id="about" aria-labelledby="intro-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>01 / TENTANG REDBOX</span>
            <span>IDENTITAS KAMI</span>
          </div>

          <div className="intro-main">
            <h2 id="intro-title">GENERASI<br /><span>TANPA BATAS.</span></h2>
            <div className="intro-description">
              <p>
                REDBOX adalah merek pakaian anak dan remaja yang mengutamakan rasa percaya diri, kreativitas, dan kebebasan berekspresi. Sejak 2021, REDBOX menghadirkan pakaian untuk usia 9–17 tahun agar bebas bergerak, nyaman beraktivitas, dan tampil dengan gaya sendiri.
              </p>
              <a className="text-link" href="#story">
                FILOSOFI KAMI <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <figure className="intro-visual">
            <img
              src="/assets/images/hero.jpg"
              alt="Foto koleksi pakaian anak dan remaja REDBOX"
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
              <span className="section-label">02 / KOLEKSI</span>
              <h2 id="collection-title">PAKAIAN SEHARI-HARI.</h2>
            </div>
            <p>Pakaian nyaman untuk bergerak, bermain, beraktivitas, dan berekspresi.</p>
          </div>

          <div className="collection-list">
            {collections.map((item) => (
              <article className="collection-item" key={item.number}>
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
                </div>
                <div className="collection-buy-links" aria-label={`Beli atau kunjungi REDBOX untuk ${item.name}`}>
                  <a
                    className="marketplace-link marketplace-shopee"
                    href={REDBOX.shopee}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Beli ${item.name} di Shopee REDBOX`}
                  >
                    <img src="https://cdn.simpleicons.org/shopee/FFFFFF" alt="" loading="lazy" />
                    <span>Shopee</span>
                  </a>
                  <a
                    className="marketplace-link marketplace-tiktok"
                    href={REDBOX.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Kunjungi TikTok REDBOX untuk ${item.name}`}
                  >
                    <img src="https://cdn.simpleicons.org/tiktok/FFFFFF" alt="" loading="lazy" />
                    <span>TikTok</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>


        <section className="size-guide-section" id="size-guide" aria-labelledby="size-guide-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>03 / SIZE GUIDE</span>
            <span>PANDUAN UKURAN REDBOX</span>
          </div>
          <div className="size-guide-heading">
            <div>
              <span className="section-label">FIND YOUR FIT</span>
              <h2 id="size-guide-title">SIZE <span>GUIDE.</span></h2>
            </div>
            <p>Panduan ukuran pakaian anak dan remaja REDBOX. Gunakan tabel sesuai jenis produk sebelum menentukan ukuran.</p>
          </div>
          <div className="size-guide-grid">
            {SIZE_GUIDES.map((guide) => (
              <article className="size-guide-card" key={guide.title}>
                <h3>{guide.title}</h3>
                <div className="size-table-wrap">
                  <table className="size-table">
                    <thead><tr>{guide.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
                    <tbody>{guide.rows.map((row) => (
                      <tr key={row[0]}>{row.map((value, index) => <td key={index}>{value}</td>)}</tr>
                    ))}</tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
          <div className="size-guide-notes">
            <p><strong>Keterangan ukuran:</strong> Semua ukuran dalam cm, kecuali BB dalam kg. Toleransi ukuran ±2 cm.</p>
            <p><strong>LD</strong> = Lebar Dada · <strong>PJB</strong> = Panjang Badan · <strong>PJT</strong> = Panjang Tangan</p>
            <p><strong>LK</strong> = Lingkar Karet (saat karet ditarik normal) · <strong>LP</strong> = Lebar Paha · <strong>PJ</strong> = Panjang · <strong>LB</strong> = Lingkar Bawah</p>
            <p>Khusus Jeans: LP berarti Lingkar Pinggang (saat celana ditarik normal). Chart Celana Sport tidak mencantumkan BB.</p>
            <p>Usia dan berat badan merupakan perkiraan. Untuk bantuan memilih ukuran, silakan <a href={REDBOX.whatsappUrl} target="_blank" rel="noopener noreferrer">hubungi REDBOX melalui WhatsApp ↗</a>.</p>
          </div>
        </section>

        <section className="lookbook-section" id="lookbook" aria-labelledby="lookbook-title" data-reveal data-animation="fade-up">
          <div className="editorial-section-heading">
            <div>
              <span className="section-label">03 / GALERI FOTO</span>
              <h2 id="lookbook-title">GALERI FOTO<span>.</span></h2>
            </div>
            <p>Koleksi foto gaya REDBOX.</p>
          </div>

          {LOOKBOOK_ITEMS.length ? (
            <div className="lookbook-grid">
              {LOOKBOOK_ITEMS.map((item, index) => (
                <button
                  className={`lookbook-item ${item.layout === "landscape" ? "is-landscape" : ""}`}
                  key={item.image}
                  type="button"
                  data-cursor-label="EXPLORE"
                  aria-label={`Buka foto galeri ${item.number || String(index + 1).padStart(2, "0")}`}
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
                <span className="section-label">GALERI FOTO REDBOX</span>
                <p>Foto pilihan REDBOX akan ditampilkan di sini.</p>
              </div>
              <span className="empty-note">GALERI FOTO ASSETS · LOCAL FILES</span>
            </div>
          )}
        </section>

        <section className="archive-section" id="campaign" aria-labelledby="campaign-title" data-reveal data-animation="scale">
          <div className="editorial-section-heading">
            <div>
              <span className="section-label">04 / PROMO ARCHIVE</span>
              <h2 id="campaign-title">LEBIH DARI <span>ORDINARY.</span></h2>
            </div>
            <p>Cerita dan kegiatan REDBOX.</p>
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
              <span className="empty-index">PROMO / ARCHIVE</span>
              <div className="campaign-empty-title">CERITA<br />SEGERA HADIR.</div>
              <p>Foto dan informasi promo REDBOX akan ditampilkan di sini.</p>
              <span className="empty-note">PROMO ASSETS · LOCAL FILES</span>
            </div>
          )}
        </section>

        <section className="campaign" id="story" aria-labelledby="story-title" data-reveal data-animation="clip">
          <img
            src="/assets/images/lookbook/look-01.jpg"
            alt="REDBOX brand story"
            loading="lazy"
            onError={hideMissingImage}
          />
          <div className="campaign-overlay" />
          <div className="campaign-content">
            <span className="section-label">05 / FILOSOFI REDBOX</span>
            <h2 id="story-title">
              TAK HARUS SAMA.<br />
              <span>SAATNYA JADI</span><br />
              DIRI SENDIRI.
            </h2>
            <p>
              Sejak {REDBOX.established}, REDBOX menghadirkan pakaian untuk anak dan remaja usia 9–17 tahun. Kami percaya setiap anak berhak tampil percaya diri, bebas berkreasi, dan menunjukkan jati dirinya.
            </p>
          </div>
          <span className="campaign-caption">{REDBOX.officialName} — SINCE {REDBOX.established}</span>
        </section>

        <section className="why-section" id="why-redbox" aria-labelledby="why-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>06 / WHY REDBOX</span>
            <span>OUR BRAND PROMISE</span>
          </div>
          <div className="why-heading">
            <h2 id="why-title">MADE FOR<br /><span>YOUR MOMENT.</span></h2>
            <p>Setiap anak dan remaja punya karakter, aktivitas, dan cara berekspresi yang berbeda. REDBOX hadir untuk menemani setiap momen dengan pilihan gaya yang terasa seperti diri sendiri.</p>
          </div>
          <div className="why-grid">
            <article className="why-card">
              <span className="why-number">01</span>
              <span className="why-mark">✳</span>
              <h3>EXPRESS YOURSELF</h3>
              <p>Gaya adalah cara setiap orang menunjukkan karakter dan kreativitasnya.</p>
            </article>
            <article className="why-card">
              <span className="why-number">02</span>
              <span className="why-mark">↗</span>
              <h3>READY TO MOVE</h3>
              <p>Pilihan pakaian untuk menemani aktivitas dan keseharian anak serta remaja.</p>
            </article>
            <article className="why-card">
              <span className="why-number">03</span>
              <span className="why-mark">R.</span>
              <h3>DETAIL MATTERS</h3>
              <p>REDBOX memperhatikan pilihan bahan, jahitan, dan detail dalam produk.</p>
            </article>
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>07 / INFORMATION</span>
            <span>HELP & SHOPPING GUIDE</span>
          </div>
          <div className="faq-layout">
            <div className="faq-intro">
              <span className="section-label">GOOD TO KNOW</span>
              <h2 id="faq-title">PUNYA<br /><span>PERTANYAAN?</span></h2>
              <p>Temukan informasi dasar sebelum memilih koleksi REDBOX. Untuk detail produk tertentu, silakan cek informasi pada halaman produk atau hubungi kami.</p>
              <a className="text-link" href={REDBOX.whatsappUrl} target="_blank" rel="noopener noreferrer">
                TANYA VIA WHATSAPP <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="faq-list">
              <details className="faq-item">
                <summary>REDBOX untuk usia berapa?</summary>
                <p>REDBOX menghadirkan pakaian untuk anak dan remaja usia 9–17 tahun.</p>
              </details>
              <details className="faq-item">
                <summary>Di mana saya bisa melihat dan membeli produk?</summary>
                <p>Kunjungi kanal resmi REDBOX di Shopee dan TikTok Shop melalui tautan yang tersedia di website ini.</p>
              </details>
              <details className="faq-item">
                <summary>Bagaimana cara memilih ukuran yang tepat?</summary>
                <p>Lihat Size Guide di website ini untuk membandingkan ukuran setiap jenis produk. Jika masih ragu, hubungi tim REDBOX melalui WhatsApp sebelum melakukan pemesanan.</p>
              </details>
              <details className="faq-item">
                <summary>Bagaimana cara mengetahui bahan dan detail produk?</summary>
                <p>Informasi bahan, warna, dan detail setiap produk mengikuti keterangan pada halaman produk terkait. Hubungi REDBOX jika ada informasi yang belum jelas.</p>
              </details>
              <details className="faq-item">
                <summary>Bagaimana informasi pembayaran, pengiriman, dan retur?</summary>
                <p>Informasi pembayaran, pengiriman, serta ketentuan pengembalian mengikuti kebijakan dan informasi yang ditampilkan pada kanal marketplace tempat transaksi dilakukan.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal data-animation="fade-up">
          <div className="section-index">
            <span>08 / KONTAK</span>
            <span>WE&apos;RE HERE TO HELP</span>
          </div>
          <div className="contact-content">
            <div className="contact-intro">
              <h2 id="contact-title">LET&apos;S <span>TERHUBUNG.</span></h2>
              <p>Have a question about REDBOX? We&apos;re here to help.</p>
              <ShopLink className="shop-link" label="Kunjungi toko resmi REDBOX di Shopee">
                KUNJUNGI TOKO KAMI <span aria-hidden="true">↗</span>
              </ShopLink>
            </div>
            <div className="contact-links" aria-label="Kontak dan media sosial resmi">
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
                  <span>Toko Resmi Shopee</span>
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
            <p>Merek Pakaian Anak & Remaja</p>
            <span>{REDBOX.officialName}</span>
            <span>EST. {REDBOX.established} · {REDBOX.country}</span>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Menu bagian bawah">
          <a href="#home">BERANDA</a>
          <a href="#collection">KOLEKSI</a>
          <a href="#lookbook">GALERI FOTO</a>
          <a href="#campaign">PROMO</a>
          <a href="#about">TENTANG</a>
          <a href="#why-redbox">WHY REDBOX</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">KONTAK</a>
          <ShopLink className="footer-shop" label="Kunjungi toko resmi REDBOX di Shopee">SHOPEE ↗</ShopLink>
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
          <span>© {REDBOX.copyrightYear} {REDBOX.officialName}. HAK CIPTA DILINDUNGI.</span>
          <a href="#home">KEMBALI KE ATAS ↑</a>
        </div>
      </footer>

      {currentLookbookItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan foto galeri"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Tutup foto"
            ref={closeLightboxRef}
            onClick={() => setLightboxIndex(null)}
          >
            <span aria-hidden="true">×</span>
          </button>
          {LOOKBOOK_ITEMS.length > 1 && (
            <button
              className="lightbox-control lightbox-previous"
              type="button"
              aria-label="Foto sebelumnya"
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
              aria-label="Foto berikutnya"
              onClick={() => moveLightbox(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}

      <a
        className="floating-whatsapp"
        href={REDBOX.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp resmi REDBOX"
        title="Chat WhatsApp REDBOX"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z" />
          <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.3-.9 1.7-.6.4-1.3.6-2.1.4-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.3-2.3-3.3-.3-1 .1-2.1.5-2.7Z" />
        </svg>
      </a>

      <button
        className={`back-to-top ${showBackToTop ? "is-visible" : ""}`}
        type="button"
        ref={backToTopRef}
        data-magnetic
        aria-label="Kembali ke atas"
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
