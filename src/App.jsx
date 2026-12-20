import { useEffect, useState } from "react";
import "./App.css";
import { REDBOX, SOCIAL_LINKS } from "./data/brand.js";
import { CAMPAIGNS, LOOKBOOK_ITEMS } from "./data/editorial.js";

const collections = [
  ["01", "KAOS PENDEK", "Nyaman untuk setiap gerak.", "/assets/images/short-sleeve.jpg"],
  ["02", "KAOS PANJANG", "Layering ringan untuk harimu.", "/assets/images/long-sleeve.jpg"],
  ["03", "KEMEJA POLO", "Rapi tanpa kehilangan gaya.", "/assets/images/polo.jpg"],
  ["04", "CELANA", "Bebas bergerak, tetap percaya diri.", "/assets/images/pants.jpg"],
  ["05", "KOLEKSI TERBARU", "Temukan pilihan favoritmu.", "/assets/images/collections.jpg"],
];

const sizeGuides = [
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

const faqs = [
  ["REDBOX untuk usia berapa?", "REDBOX menghadirkan pakaian untuk anak dan remaja usia sekitar 9–17 tahun."],
  ["Bagaimana memilih ukuran yang tepat?", "Gunakan panduan ukuran di halaman ini sebagai acuan. Ukur pakaian yang biasa dipakai dan bandingkan dengan tabel. Toleransi ukuran dapat berbeda sekitar 2 cm."],
  ["Di mana bisa membeli produk REDBOX?", "Kunjungi toko resmi REDBOX_OFFICIALSTORE di Shopee melalui tombol belanja pada website ini."],
  ["Bagaimana menghubungi REDBOX?", "Kamu dapat menghubungi tim REDBOX melalui WhatsApp atau akun media sosial resmi yang tercantum di halaman kontak."],
];

function Reveal({ children, className = "" }) {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div className={`reveal ${className}`}>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSize, setActiveSize] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((value) => (value + 1) % LOOKBOOK_ITEMS.length);
      if (event.key === "ArrowLeft") setLightbox((value) => (value - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
    };
  }, [lightbox]);

  const navItems = [["Koleksi", "#collection"], ["Size Guide", "#size-guide"], ["Lookbook", "#lookbook"], ["Cerita Kami", "#story"], ["Kontak", "#contact"]];

  return (
    <>
      <div className="announcement">REDBOX OFFICIAL <span>·</span> NYAMAN BERGERAK, BEBAS BEREKSPRESI</div>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="brand-mark" href="#home" aria-label="REDBOX home"><img src="/assets/logo/logo-lockup.png" alt="REDBOX OFFICIAL" /></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navigasi utama">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-shop" href={REDBOX.shopee} target="_blank" rel="noreferrer">BELANJA ↗</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label="Buka menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}><span/><span/></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true"/>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"/> INDONESIAN KIDS & TEEN FASHION · EST. 2021</p>
            <h1>BERANI<br/><em>JADI DIRIMU.</em></h1>
            <p className="hero-description">Gaya yang mengikuti langkahmu. Pakaian nyaman untuk anak dan remaja yang terus bergerak, tumbuh, dan mengekspresikan diri.</p>
            <div className="hero-actions"><a className="button button-red" href={REDBOX.shopee} target="_blank" rel="noreferrer">JELAJAHI KOLEKSI <span>↗</span></a><a className="text-link" href="#story">KENALI REDBOX <span>↓</span></a></div>
            <div className="hero-index"><span>01 / 05</span><span>MADE FOR EVERY MOVE</span></div>
          </div>
          <div className="hero-art" aria-label="Kampanye fashion REDBOX">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="hero-image-card"><img src="/assets/images/hero.jpg" alt="Kampanye pakaian REDBOX" fetchPriority="high"/><span className="image-stamp">R<br/>B</span></div>
            <div className="floating-label label-top">MOVE<br/>YOUR WAY</div>
            <div className="floating-label label-bottom">REDBOX<br/><b>OFFICIAL</b></div>
            <div className="hero-vertical">STYLE IS YOURS · SINCE 2021</div>
          </div>
          <a className="scroll-cue" href="#collection"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="ticker" aria-label="Brand statement"><div className="ticker-track">{Array.from({length: 4}, (_, i) => <span key={i}>BE YOURSELF <b>✳</b> MOVE FREELY <b>✳</b> REDBOX OFFICIAL <b>✳</b></span>)}</div></section>

        <section className="section collection-section" id="collection">
          <Reveal><div className="section-heading"><div><p className="eyebrow">01 — THE COLLECTION</p><h2>PILIH GAYAMU<span>.</span></h2></div><p>Dibuat untuk menemani setiap cerita, setiap gerak, dan setiap versi dirimu.</p></div></Reveal>
          <div className="collection-grid">{collections.map(([number, name, description, image], index) => <Reveal className={index === 0 ? "collection-card card-featured" : "collection-card"} key={number}><a href={REDBOX.shopee} target="_blank" rel="noreferrer" className="collection-link"><div className="collection-image"><img src={image} alt={name} loading="lazy"/><span className="collection-number">{number}</span><span className="collection-arrow">↗</span></div><div className="collection-meta"><div><h3>{name}</h3><p>{description}</p></div><span>EXPLORE</span></div></a></Reveal>)}</div>
        </section>

        <section className="manifesto">
          <div className="manifesto-orb" aria-hidden="true"><span>R</span></div>
          <Reveal><p className="eyebrow">A LITTLE MORE ABOUT US</p><h2>BUKAN SEKADAR<br/><em>PAKAIAN.</em></h2><p className="manifesto-copy">Ini tentang rasa nyaman menjadi diri sendiri. Tentang berani mencoba, bebas bergerak, dan tumbuh dengan cara yang kamu pilih.</p></Reveal>
          <span className="manifesto-side">EXPRESS YOURSELF · READY TO MOVE · DETAIL MATTERS</span>
        </section>

        <section className="section size-section" id="size-guide">
          <Reveal><div className="section-heading"><div><p className="eyebrow">02 — FIND YOUR FIT</p><h2>UKURAN YANG<br/>PAS<span>.</span></h2></div><p>Gunakan panduan berikut untuk menemukan ukuran yang nyaman. Semua ukuran dalam sentimeter kecuali berat badan.</p></div></Reveal>
          <div className="size-layout"><div className="size-tabs" role="tablist" aria-label="Kategori panduan ukuran">{sizeGuides.map((guide, index) => <button key={guide.title} type="button" role="tab" aria-selected={activeSize === index} className={activeSize === index ? "size-tab active" : "size-tab"} onClick={() => setActiveSize(index)}><span>{String(index + 1).padStart(2, "0")}</span>{guide.title}</button>)}</div><div className="size-table-wrap"><div className="size-table-title"><span>SIZE CHART</span><b>{sizeGuides[activeSize].title}</b></div><div className="table-scroll"><table><thead><tr>{sizeGuides[activeSize].columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{sizeGuides[activeSize].rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div><p className="size-note">* Toleransi pengukuran sekitar ±2 cm. Disarankan mengukur pakaian yang biasa digunakan.</p></div></div>
        </section>

        <section className="lookbook-section" id="lookbook"><div className="section lookbook-inner"><Reveal><div className="section-heading light-heading"><div><p className="eyebrow">03 — THE LOOKBOOK</p><h2>REAL PEOPLE.<br/><em>REAL MOVES.</em></h2></div><p>Setiap hari adalah ruang untuk berekspresi. Lihat dunia REDBOX melalui lensa kami.</p></div></Reveal><div className="lookbook-grid">{LOOKBOOK_ITEMS.map((item, index) => <Reveal key={item.image} className="lookbook-item"><button type="button" onClick={() => setLightbox(index)} aria-label={`Lihat foto ${item.caption}`}><img src={item.image} alt={item.alt} loading="lazy"/><span className="lookbook-overlay"><b>{item.caption}</b><small>VIEW IMAGE ↗</small></span></button></Reveal>)}<div className="lookbook-note"><span>REDBOX</span><p>WEAR YOUR<br/>OWN STORY.</p><small>COLLECTION / 2026</small></div></div></div></section>

        <section className="campaign-section"><div className="campaign-image"><img src={CAMPAIGNS[0]?.image || "/assets/images/collections.jpg"} alt={CAMPAIGNS[0]?.imageAlt || "Kampanye REDBOX"} loading="lazy"/></div><div className="campaign-copy"><p className="eyebrow">04 — CAMPAIGN ARCHIVE</p><span className="campaign-number">01 / 2026</span><h2>MAKE<br/><em>YOUR MOVE.</em></h2><p>Temukan koleksi dan kabar terbaru REDBOX melalui toko resmi kami.</p><a className="button button-light" href={REDBOX.shopee} target="_blank" rel="noreferrer">KUNJUNGI TOKO <span>↗</span></a></div></section>

        <section className="section story-section" id="story"><Reveal><div className="story-top"><p className="eyebrow">05 — OUR STORY · EST. 2021</p><span>INDONESIA</span></div><h2>NYAMAN BERGERAK.<br/><em>BEBAS BEREKSPRESI.</em></h2><div className="story-bottom"><p>REDBOX hadir untuk anak dan remaja yang punya banyak hal untuk dijelajahi. Kami percaya pakaian seharusnya memberi ruang untuk bergerak, mencoba hal baru, dan menjadi diri sendiri.</p><div className="story-values"><div><b>01</b><span>EXPRESS<br/>YOURSELF</span></div><div><b>02</b><span>READY<br/>TO MOVE</span></div><div><b>03</b><span>DETAIL<br/>MATTERS</span></div></div></div></Reveal></section>

        <section className="faq-section" id="faq"><div className="section faq-layout"><Reveal><div><p className="eyebrow">GOOD TO KNOW</p><h2>ADA YANG<br/><em>DITANYAKAN?</em></h2><p className="faq-intro">Beberapa hal yang mungkin ingin kamu ketahui tentang REDBOX.</p></div></Reveal><div className="faq-list">{faqs.map(([question, answer], index) => <div className={openFaq === index ? "faq-item open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><b>{openFaq === index ? "−" : "+"}</b></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>

        <section className="contact-section" id="contact"><div className="section contact-inner"><Reveal><p className="eyebrow">LET'S CONNECT</p><h2>LET'S MAKE<br/><em>YOUR MOVE.</em></h2><p className="contact-lead">Temukan koleksi favoritmu atau sapa kami melalui kanal resmi REDBOX.</p><a className="button button-red" href={REDBOX.shopee} target="_blank" rel="noreferrer">SHOP REDBOX <span>↗</span></a></Reveal><div className="social-list">{SOCIAL_LINKS.filter((link) => link.name !== "WhatsApp").map((link) => <a href={link.href} key={link.name} target="_blank" rel="noreferrer"><span>{link.name}</span><b>{link.username}</b><i>↗</i></a>)}<a href={REDBOX.whatsappUrl} target="_blank" rel="noreferrer"><span>WhatsApp</span><b>+62 813-2489-8585</b><i>↗</i></a></div></div></section>
      </main>

      <footer className="site-footer"><a href="#home" className="footer-logo"><img src="/assets/logo/logo-lockup.png" alt="REDBOX OFFICIAL"/></a><p>NYAMAN BERGERAK. BEBAS BEREKSPRESI.</p><span>© {REBOX_YEAR()} REDBOX OFFICIAL · INDONESIA</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
      <a className="floating-whatsapp" href={REDBOX.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp REDBOX">✳</a>

      {lightbox !== null && LOOKBOOK_ITEMS[lightbox] && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Foto lookbook" onClick={(event) => { if (event.target === event.currentTarget) setLightbox(null); }}><button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Tutup">×</button><img src={LOOKBOOK_ITEMS[lightbox].image} alt={LOOKBOOK_ITEMS[lightbox].alt}/><p>{LOOKBOOK_ITEMS[lightbox].caption}</p></div>}
    </>
  );
}

function REBOX_YEAR() { return REDBOX.copyrightYear || new Date().getFullYear(); }

export default App;
