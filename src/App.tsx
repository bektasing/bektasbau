import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Menu,
  X,
  ArrowRight,
  CheckSquare,
  ShieldCheck,
  Award,
  Users,
  HardHat,
  MessageSquare,
  Maximize2,
  ChevronRight,
  ExternalLink,
  Building2,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, GalleryItem, Language, translations } from './data/translations';
import { LegalModals, LegalModalType } from './components/LegalModals';
import { ProjectInquiryWizard } from './components/ProjectInquiryWizard';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('bektas_lang');
    return saved === 'de' || saved === 'en' || saved === 'tr' ? saved : 'de';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [cookieConsent, setCookieConsent] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('bektas_cookie_consent'));
  });

  // Contact form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactPrivacy, setContactPrivacy] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem('bektas_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSelectServiceForInquiry = (formCategoryKey: string) => {
    setPreselectedService(formCategoryKey);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail || !contactMessage || !contactPrivacy) return;
    const subject = encodeURIComponent(`Kontaktanfrage über Website – ${contactName || contactEmail}`);
    const body = encodeURIComponent(
      `Name: ${contactName}\nE-Mail: ${contactEmail}\nTelefon: ${contactPhone}\n\nNachricht:\n${contactMessage}`
    );
    window.location.href = `mailto:${COMPANY_INFO.emailPrimary}?subject=${subject}&body=${body}`;
    setContactSubmitted(true);
  };

  const handleQuickContactWhatsapp = () => {
    const msg = encodeURIComponent(
      `Guten Tag Bektas Bau GmbH,\n\nName: ${contactName || '-'}\nE-Mail: ${contactEmail || '-'}\nTelefon: ${contactPhone || '-'}\n\nAnfrage:\n${contactMessage || 'Ich interessiere mich für Ihre Bauleistungen.'}`
    );
    window.open(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const filteredGallery =
    galleryFilter === 'all'
      ? t.gallery.items
      : t.gallery.items.filter((item) => item.category === galleryFilter);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#E8E6E1] flex flex-col">
      {/* Top Industrial Hazard Stripe */}
      <div className="h-1.5 w-full bg-hazard-stripe" />

      {/* Top Engineering Specification Bar */}
      <div className="border-b-2 border-[#3D3D3D] bg-[#161616] font-mono-tech text-xs text-[#A3A09A]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center divide-x-2 divide-[#2E2E2E]">
            <a
              href="https://maps.google.com/?q=Berliner+Straße+56,+44143+Dortmund"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 py-2.5 pr-4 hover:text-[#D9531E]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D9531E]" />
              <span className="font-bold uppercase">
                {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}
              </span>
            </a>
            <span className="hidden md:flex items-center gap-2 py-2.5 px-4">
              <Clock className="h-3.5 w-3.5 text-[#E5A000]" />
              <span>
                {lang === 'de'
                  ? COMPANY_INFO.hoursDe
                  : lang === 'en'
                  ? COMPANY_INFO.hoursEn
                  : COMPANY_INFO.hoursTr}
              </span>
            </span>
            <span className="hidden xl:flex items-center gap-2 py-2.5 pl-4 text-[#E8E6E1]">
              <Globe className="h-3.5 w-3.5 text-[#D9531E]" />
              <span className="uppercase">{t.nav.topBarRegion}</span>
            </span>
          </div>

          <div className="flex items-center divide-x-2 divide-[#2E2E2E] ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneIntl}`}
              className="flex items-center gap-2 py-2.5 px-4 font-bold text-[#E8E6E1] hover:bg-[#D9531E] hover:text-[#111111]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D9531E]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emailPrimary}`}
              className="hidden sm:flex items-center gap-2 py-2.5 px-4 hover:bg-[#E8E6E1] hover:text-[#111111]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D9531E]" />
              <span>{COMPANY_INFO.emailPrimary}</span>
            </a>

            {/* Sharp Rectangular Language Selector */}
            <div className="flex items-center pl-3 py-1.5">
              {(['de', 'en', 'tr'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`border-2 px-2.5 py-1 font-mono-tech text-xs font-black uppercase transition-none ${
                    lang === l
                      ? 'border-[#D9531E] bg-[#D9531E] text-[#111111]'
                      : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Structural Steel Navigation Bar (Plankopf Style) */}
      <header className="sticky top-0 z-40 border-b-2 border-[#525252] bg-[#1E1E1E]">
        <div className="mx-auto flex max-w-7xl items-stretch justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo Block */}
          <a
            href="#home"
            className="flex items-center gap-3.5 py-3.5 pr-6 border-r-2 border-[#3D3D3D] group"
          >
            <div className="flex h-12 w-12 items-center justify-center border-2 border-[#D9531E] bg-[#141414] p-1.5 group-hover:bg-[#D9531E]">
              <img
                src="/images/logo-icon.png"
                alt="Bektas Bau GmbH Logo"
                className="h-full w-full object-contain group-hover:brightness-0"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-black tracking-tight text-[#E8E6E1] uppercase leading-none">
                BEKTAS <span className="text-[#D9531E]">BAU</span>{' '}
                <span className="font-mono-tech text-xs font-bold text-[#A3A09A]">GMBH</span>
              </span>
              <span className="mt-1 font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#E5A000] uppercase">
                HOCH- & INGENIEURBAU
              </span>
            </div>
          </a>

          {/* Desktop Structural Grid Navigation */}
          <nav className="hidden lg:flex items-stretch font-mono-tech text-xs font-bold uppercase tracking-wider text-[#E8E6E1]">
            {[
              { href: '#home', label: t.nav.home },
              { href: '#about', label: t.nav.about },
              { href: '#services', label: t.nav.services },
              { href: '#gallery', label: t.nav.gallery },
              { href: '#inquiry', label: t.nav.inquiry },
              { href: '#contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center border-r-2 border-[#3D3D3D] px-4 xl:px-5 hover:bg-[#E8E6E1] hover:text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Plates */}
          <div className="hidden lg:flex items-center gap-3 pl-4 py-2.5">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-steel-yellow inline-flex items-center gap-2 px-3.5 py-2.5 text-xs"
              title="WhatsApp Direkt"
            >
              <MessageSquare className="h-4 w-4 stroke-[2.5]" />
              <span>WHATSAPP</span>
            </a>
            <a
              href="#inquiry"
              className="btn-steel-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden py-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menü öffnen"
              className="flex h-11 w-11 items-center justify-center border-2 border-[#525252] bg-[#141414] text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-[#525252] bg-[#1A1A1A] px-4 pt-4 pb-6 space-y-4">
            <div className="grid border-2 border-[#3D3D3D] divide-y-2 divide-[#3D3D3D] font-mono-tech text-sm font-bold uppercase text-[#E8E6E1]">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                01 // {t.nav.home}
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                02 // {t.nav.about}
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                03 // {t.nav.services}
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                04 // {t.nav.gallery}
              </a>
              <a
                href="#inquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                05 // {t.nav.inquiry}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 hover:bg-[#D9531E] hover:text-[#111111]"
              >
                06 // {t.nav.contact}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-steel-yellow flex items-center justify-center gap-2 py-3.5 text-xs"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WHATSAPP</span>
              </a>
              <a
                href="#inquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-steel-primary flex items-center justify-center gap-2 py-3.5 text-xs"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION — HEAVY STRUCTURAL ENGINEERING */}
      <section
        id="home"
        className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-between border-b-2 border-[#525252] bg-[#1A1A1A] overflow-hidden"
      >
        {/* Background Construction Photo with Raw Industrial Contrast */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.jpg"
            alt="Bektas Bau GmbH Baustelle Dortmund"
            className="h-full w-full object-cover object-center contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-[#1A1A1A]/80" />
          <div className="bg-structural-grid absolute inset-0 opacity-60" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 pt-14 pb-12 sm:px-6 lg:px-8 lg:pt-20">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              {/* Rectangular Steel Specification Stamp */}
              <div className="inline-flex flex-wrap items-center gap-2.5 border-2 border-[#D9531E] bg-[#141414] px-4 py-2 font-mono-tech text-xs font-bold tracking-wider text-[#D9531E] uppercase shadow-[4px_4px_0px_0px_#0D0D0D]">
                <HardHat className="h-4 w-4 shrink-0 text-[#E5A000]" />
                <span>{t.hero.badge}</span>
              </div>

              {/* Heavy Block Headline */}
              <div className="border-l-4 border-[#D9531E] pl-5 sm:pl-7">
                <h1 className="text-4xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-6xl lg:text-7xl leading-[0.98]">
                  {t.hero.titleMain}
                  <span className="block text-[#D9531E] mt-1">{t.hero.titleHighlight}</span>
                </h1>
                <p className="mt-3 font-mono-tech text-sm sm:text-base font-bold uppercase tracking-widest text-[#E5A000]">
                  // {t.hero.titleSub}
                </p>
              </div>

              {/* Lead Paragraph inside Concrete Frame */}
              <div className="border-2 border-[#3D3D3D] bg-[#1E1E1E]/95 p-5 max-w-2xl">
                <p className="text-base leading-relaxed text-[#D4D2CD] font-medium">
                  {t.hero.description}
                </p>
              </div>

              {/* Heavy Steel Plate CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#inquiry"
                  className="btn-steel-primary inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </a>

                <a
                  href="#services"
                  className="btn-steel-secondary inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </a>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-steel-yellow inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm"
                >
                  <MessageSquare className="h-4 w-4 stroke-[2.5]" />
                  <span>{t.hero.ctaWhatsapp}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Technical Blueprint Stamp Box (Plankopf) */}
            <div className="lg:col-span-4">
              <div className="border-2 border-[#525252] bg-[#161616] p-5 font-mono-tech text-xs shadow-[6px_6px_0px_0px_#0D0D0D]">
                <div className="flex items-center justify-between border-b-2 border-[#3D3D3D] pb-3 text-[#D9531E] font-bold">
                  <span>TECHNISCHES STAMMDATENBLATT</span>
                  <span>DIN EN 13670</span>
                </div>
                <div className="divide-y divide-[#2E2E2E] py-2">
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">FIRMA:</span>
                    <span className="font-bold text-[#E8E6E1]">{COMPANY_INFO.name}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">STANDORT:</span>
                    <span className="font-bold text-[#E8E6E1]">44143 DORTMUND</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">REGISTER:</span>
                    <span className="font-bold text-[#E5A000]">{COMPANY_INFO.registerNumber}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">GESCHÄFTSFÜHRER:</span>
                    <span className="font-bold text-[#E8E6E1]">{COMPANY_INFO.ceo}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">PERSONALSTÄRKE:</span>
                    <span className="font-bold text-[#D9531E]">&gt; 60 FACHKRÄFTE</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#A3A09A]">KOORDINATEN:</span>
                    <span className="text-[#E8E6E1]">{COMPANY_INFO.coordinates}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Structural Steel Metrics Grid */}
        <div className="relative z-10 border-t-2 border-[#525252] bg-[#161616]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#3D3D3D] border-x-2 border-[#3D3D3D]">
              {t.hero.stats.map((stat, idx) => (
                <div key={idx} className="p-6 bg-[#1C1C1C] hover:bg-[#242424]">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold text-[#A3A09A]">
                    <span>KENNZAHL // 0{idx + 1}</span>
                    <span className="h-2.5 w-2.5 bg-[#D9531E]" />
                  </div>
                  <div className="mt-2 font-display text-3xl sm:text-4xl font-black uppercase text-[#E8E6E1]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm font-extrabold uppercase text-[#D9531E]">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[#A3A09A]">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US ("ÜBER UNS") SECTION */}
      <section id="about" className="relative py-24 bg-[#1C1C1C] border-b-2 border-[#3D3D3D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Heavy Framed Industrial Photo Matrix */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 border-2 border-[#525252] bg-[#141414] p-2 shadow-[6px_6px_0px_0px_#0D0D0D]">
                  <img
                    src="/images/img3.jpg"
                    alt="Bektas Bau Turmbau Gleitschalung"
                    className="h-72 sm:h-80 w-full object-cover contrast-110"
                  />
                  <div className="mt-2 flex items-center justify-between bg-[#1E1E1E] px-2.5 py-1.5 font-mono-tech text-[10px] text-[#A3A09A]">
                    <span>ABB. 01 // GLEITSCHALUNG</span>
                    <span className="text-[#D9531E] font-bold">24/7 BETRIEB</span>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="border-2 border-[#525252] bg-[#141414] p-2 h-48 shadow-[6px_6px_0px_0px_#0D0D0D]">
                    <img
                      src="/images/img1.jpg"
                      alt="Bektas Bau Baustahlverlegung"
                      className="h-full w-full object-cover contrast-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-2 border-[#D9531E] bg-[#161616] p-4 shadow-[6px_6px_0px_0px_#D9531E]">
                    <Award className="h-8 w-8 text-[#D9531E]" />
                    <div>
                      <span className="font-mono-tech text-[10px] font-bold uppercase text-[#E5A000] block">
                        QUALIFIKATION
                      </span>
                      <span className="font-display text-xl font-black uppercase text-[#E8E6E1] block">
                        MEISTERBETRIEB
                      </span>
                      <span className="font-mono-tech text-xs text-[#A3A09A] mt-1 block">
                        Eisen-, Schalungs- & Betonbau
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-5 border-2 border-[#525252] bg-[#141414] p-2 h-52 shadow-[6px_6px_0px_0px_#0D0D0D]">
                  <img
                    src="/images/img4.jpg"
                    alt="Bektas Bau Wasseraufbereitungsanlage Rundbehälter"
                    className="h-full w-full object-cover contrast-110"
                  />
                </div>
                <div className="col-span-7 border-2 border-[#525252] bg-[#141414] p-2 h-52 shadow-[6px_6px_0px_0px_#0D0D0D] relative">
                  <img
                    src="/images/img2.jpg"
                    alt="Bektas Bau Brückenbau Kranmontage"
                    className="h-full w-full object-cover contrast-110"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-[#141414]/95 border border-[#525252] px-3 py-2 flex items-center gap-2 font-mono-tech text-xs font-bold text-[#E8E6E1]">
                    <Users className="h-4 w-4 text-[#D9531E] shrink-0" />
                    <span>60+ FACHKRÄFTE // DE · NL · FR</span>
                  </div>
                </div>
              </div>

              {/* Official Registration Block */}
              <div className="flex items-center justify-between border-2 border-[#525252] bg-[#222222] px-5 py-4 font-mono-tech text-xs">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#D9531E] shrink-0" />
                  <div>
                    <div className="font-bold uppercase text-[#E8E6E1]">{t.about.certBannerTitle}</div>
                    <div className="text-[#A3A09A]">{t.about.certBannerSub}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegalModal('imprint')}
                  className="border-2 border-[#D9531E] bg-[#1A1A1A] px-3 py-1.5 font-bold uppercase text-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111] shrink-0 ml-2"
                >
                  IMPRESSUM →
                </button>
              </div>
            </div>

            {/* Right Column: Structural Copy & 4 Steel Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
                <Building2 className="h-3.5 w-3.5" />
                <span>[ SEKTION 01 // {t.about.eyebrow} ]</span>
              </div>

              <h2 className="text-3xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-4xl leading-[1.08]">
                {t.about.title}
              </h2>

              <div className="border-l-4 border-[#E5A000] bg-[#222222] p-4 font-bold text-[#E8E6E1] leading-relaxed">
                {t.about.lead}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#C2C0B8]">{t.about.p1}</p>

              <p className="text-sm sm:text-base leading-relaxed text-[#C2C0B8]">{t.about.p2}</p>

              {/* 4 Value Pillars in Rigid Grid */}
              <div className="grid sm:grid-cols-2 border-2 border-[#3D3D3D] bg-[#222222] divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#3D3D3D]">
                {t.about.highlights.slice(0, 2).map((item, i) => (
                  <div key={i} className="p-5 hover:bg-[#282828]">
                    <div className="flex items-center gap-2 font-black uppercase text-[#E8E6E1] text-sm">
                      <CheckSquare className="h-4 w-4 text-[#D9531E] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A09A]">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 border-2 border-t-0 border-[#3D3D3D] bg-[#222222] divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#3D3D3D] -mt-6">
                {t.about.highlights.slice(2, 4).map((item, i) => (
                  <div key={i} className="p-5 hover:bg-[#282828]">
                    <div className="flex items-center gap-2 font-black uppercase text-[#E8E6E1] text-sm">
                      <CheckSquare className="h-4 w-4 text-[#D9531E] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A09A]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES ("LEISTUNGEN") SECTION — HEAVY INDUSTRIAL MATRIX */}
      <section id="services" className="relative py-24 bg-[#181818] bg-structural-grid border-b-2 border-[#3D3D3D]">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-[#3D3D3D] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
                <span>[ SEKTION 02 // {t.servicesSection.eyebrow} ]</span>
              </div>
              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-5xl max-w-3xl leading-[1.05]">
                {t.servicesSection.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A3A09A] border-l-4 border-[#E5A000] pl-4">
              {t.servicesSection.subtitle}
            </p>
          </div>

          {/* 8 Service Blocks Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.servicesSection.items.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between border-2 border-[#3D3D3D] bg-[#202020] shadow-[6px_6px_0px_0px_#0D0D0D] hover:border-[#D9531E]"
              >
                <div>
                  {/* Image Plate Header */}
                  <div className="relative h-44 overflow-hidden border-b-2 border-[#3D3D3D] bg-[#141414]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover contrast-125 grayscale-[20%] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-[#141414]/45" />
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-between border-b border-[#3D3D3D] bg-[#141414]/95 px-3 py-1.5">
                      <span className="font-mono-tech text-xs font-black text-[#D9531E]">
                        GEWERK // {service.code}
                      </span>
                      <span className="bg-[#D9531E] px-2 py-0.5 font-mono-tech text-[10px] font-black uppercase text-[#111111]">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="text-[15px] font-black uppercase text-[#E8E6E1] group-hover:text-[#D9531E] leading-snug break-words hyphens-auto">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A3A09A]">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-2 border-t-2 border-[#333333] pt-3.5">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#D4D2CD]">
                          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9531E] stroke-[3]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Solid Rectangular Action Plate */}
                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceForInquiry(service.formCategoryKey)}
                    className="flex w-full items-center justify-between border-2 border-[#525252] bg-[#161616] px-4 py-3 font-mono-tech text-xs font-bold uppercase text-[#E8E6E1] transition-none hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
                  >
                    <span>{t.servicesSection.inquireBtn}</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIAL WHATSAPP DISPATCH BAR */}
      <section className="bg-[#1A1A1A] py-12 border-b-2 border-[#3D3D3D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-2 border-[#E5A000] bg-[#222222] p-6 sm:p-8 lg:flex-row lg:items-center shadow-[8px_8px_0px_0px_#0D0D0D]">
            <div className="flex items-start sm:items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border-2 border-[#E5A000] bg-[#E5A000] text-[#111111]">
                <MessageSquare className="h-8 w-8 stroke-[2.5]" />
              </div>
              <div>
                <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#E5A000]">
                  // {COMPANY_INFO.name} • SOFORTKONTAKT BAULEITUNG
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase text-[#E8E6E1] mt-1">
                  {t.whatsappBanner.title}
                </h3>
                <p className="text-sm text-[#A3A09A] mt-1 max-w-2xl">
                  {t.whatsappBanner.subtitle}
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Guten Tag Bektas Bau GmbH, wir haben eine Anfrage zu einem Bauprojekt:'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-steel-yellow inline-flex shrink-0 items-center gap-3 px-7 py-4 text-sm"
            >
              <MessageSquare className="h-4 w-4 stroke-[2.5]" />
              <span>{t.whatsappBanner.button}</span>
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY & REFERENCES SECTION */}
      <section id="gallery" className="py-24 bg-[#1A1A1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-[#3D3D3D] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
                <span>[ SEKTION 03 // {t.gallery.eyebrow} ]</span>
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-5xl">
                {t.gallery.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A3A09A]">{t.gallery.subtitle}</p>
            </div>

            {/* Sharp Rectangular Filter Plates */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', t.gallery.filters.all],
                  ['ingenieurbau', t.gallery.filters.ingenieurbau],
                  ['gleitschalung', t.gallery.filters.gleitschalung],
                  ['wasserbau', t.gallery.filters.wasserbau],
                  ['baustahl', t.gallery.filters.baustahl],
                ] as [string, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGalleryFilter(key)}
                  className={`border-2 px-4 py-2.5 font-mono-tech text-xs font-bold uppercase transition-none ${
                    galleryFilter === key
                      ? 'border-[#D9531E] bg-[#D9531E] text-[#111111] shadow-[3px_3px_0px_0px_#0D0D0D]'
                      : 'border-[#3D3D3D] bg-[#222222] text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Structural Gallery Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`group cursor-pointer border-2 border-[#3D3D3D] bg-[#222222] shadow-[6px_6px_0px_0px_#0D0D0D] hover:border-[#D9531E] ${
                  index === 0 && galleryFilter === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative h-72 sm:h-80 overflow-hidden bg-[#141414] border-b-2 border-[#3D3D3D]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover contrast-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center border-2 border-[#525252] bg-[#141414] text-[#E8E6E1] group-hover:border-[#D9531E] group-hover:bg-[#D9531E] group-hover:text-[#111111]">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>

                <div className="p-5 bg-[#202020]">
                  <div className="font-mono-tech text-xs font-bold uppercase text-[#E5A000]">
                    // {item.location}
                  </div>
                  <h3 className="mt-1 text-lg font-black uppercase text-[#E8E6E1] group-hover:text-[#D9531E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#A3A09A] leading-relaxed">{item.description}</p>
                  <div className="mt-4 inline-block border border-[#525252] bg-[#161616] px-3 py-1.5 font-mono-tech text-[11px] font-bold text-[#E8E6E1] uppercase">
                    {item.specs}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-5xl w-full border-2 border-[#D9531E] bg-[#1A1A1A] shadow-[10px_10px_0px_0px_#0D0D0D]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center border-2 border-[#525252] bg-[#141414] text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
            >
              <X className="h-5 w-5 stroke-[2.5]" />
            </button>
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#111111] flex items-center justify-center max-h-[75vh] border-b-2 lg:border-b-0 lg:border-r-2 border-[#3D3D3D]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#1E1E1E]">
                <div className="space-y-4">
                  <span className="inline-block border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                    {lightboxItem.categoryLabel}
                  </span>
                  <h3 className="text-2xl font-black uppercase text-[#E8E6E1]">
                    {lightboxItem.title}
                  </h3>
                  <p className="font-mono-tech text-xs font-bold text-[#E5A000]">
                    {lightboxItem.location}
                  </p>
                  <p className="text-sm leading-relaxed text-[#A3A09A]">
                    {lightboxItem.description}
                  </p>
                  <div className="border-2 border-[#3D3D3D] bg-[#141414] p-3 font-mono-tech text-xs text-[#E8E6E1]">
                    {lightboxItem.specs}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#inquiry"
                    onClick={() => setLightboxItem(null)}
                    className="btn-steel-primary flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs"
                  >
                    <span>PROJEKT ANFRAGEN</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5-STEP INTERACTIVE PROJECT INQUIRY WIZARD */}
      <ProjectInquiryWizard
        lang={lang}
        preselectedService={preselectedService}
        onOpenLegal={(modal) => setActiveLegalModal(modal)}
      />

      {/* CONTACT & DORTMUND HEADQUARTERS SECTION */}
      <section id="contact" className="py-24 bg-[#1A1A1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 border-b-2 border-[#3D3D3D] pb-6">
            <div className="inline-flex items-center gap-2 border-2 border-[#D9531E] bg-[#141414] px-3 py-1 font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              <span>[ SEKTION 05 // {t.contact.eyebrow} ]</span>
            </div>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A3A09A]">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Heavy Steel Contact Blocks & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border-2 border-[#3D3D3D] bg-[#222222] p-5 shadow-[4px_4px_0px_0px_#0D0D0D]">
                  <MapPin className="h-6 w-6 text-[#D9531E] mb-3" />
                  <h3 className="font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                    {t.contact.addressTitle}
                  </h3>
                  <p className="mt-1 text-sm font-black uppercase text-[#E8E6E1]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-sm text-[#A3A09A]">{COMPANY_INFO.street}</p>
                  <p className="text-sm text-[#A3A09A]">{COMPANY_INFO.zipCity}</p>
                </div>

                <div className="border-2 border-[#3D3D3D] bg-[#222222] p-5 shadow-[4px_4px_0px_0px_#0D0D0D]">
                  <Phone className="h-6 w-6 text-[#D9531E] mb-3" />
                  <h3 className="font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                    {t.contact.phoneTitle}
                  </h3>
                  <a
                    href={`tel:${COMPANY_INFO.phoneIntl}`}
                    className="mt-1 block font-mono-tech text-base font-black text-[#E8E6E1] hover:text-[#D9531E]"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 font-mono-tech text-[11px] text-[#A3A09A]">ZENTRALE DORTMUND</p>
                </div>

                <div className="border-2 border-[#3D3D3D] bg-[#222222] p-5 shadow-[4px_4px_0px_0px_#0D0D0D]">
                  <Mail className="h-6 w-6 text-[#D9531E] mb-3" />
                  <h3 className="font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                    {t.contact.emailTitle}
                  </h3>
                  <a
                    href={`mailto:${COMPANY_INFO.emailPrimary}`}
                    className="mt-1 block font-mono-tech text-xs font-bold text-[#D9531E] hover:underline break-all"
                  >
                    {COMPANY_INFO.emailPrimary}
                  </a>
                  <p className="mt-1 font-mono-tech text-[11px] text-[#A3A09A]">
                    {COMPANY_INFO.emailSecondary}
                  </p>
                </div>

                <div className="border-2 border-[#3D3D3D] bg-[#222222] p-5 shadow-[4px_4px_0px_0px_#0D0D0D]">
                  <Clock className="h-6 w-6 text-[#E5A000] mb-3" />
                  <h3 className="font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                    {t.contact.hoursTitle}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs font-bold text-[#E8E6E1]">
                    {lang === 'de'
                      ? COMPANY_INFO.hoursDe
                      : lang === 'en'
                      ? COMPANY_INFO.hoursEn
                      : COMPANY_INFO.hoursTr}
                  </p>
                  <p className="mt-1 font-mono-tech text-[11px] text-[#A3A09A]">MO – FR GEÖFFNET</p>
                </div>
              </div>

              {/* Map Block */}
              <div className="border-2 border-[#525252] bg-[#222222] shadow-[6px_6px_0px_0px_#0D0D0D]">
                <iframe
                  title="Bektas Bau GmbH Standort Dortmund"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=7.4795%2C51.5092%2C7.4995%2C51.5192&layer=mapnik&marker=51.5142%2C7.4895"
                  className="h-60 w-full border-0 grayscale contrast-150 brightness-90"
                  loading="lazy"
                />
                <div className="flex items-center justify-between px-4 py-3 bg-[#161616] border-t-2 border-[#3D3D3D]">
                  <span className="font-mono-tech text-xs font-bold text-[#E8E6E1] uppercase">
                    BERLINER STR. 56 // 44143 DORTMUND
                  </span>
                  <a
                    href="https://maps.google.com/?q=Berliner+Straße+56,+44143+Dortmund"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#D9531E] uppercase hover:underline"
                  >
                    <span>{t.contact.routeBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Heavy Structural Contact Form */}
            <div className="lg:col-span-7">
              <div className="border-2 border-[#525252] bg-[#222222] p-6 sm:p-10 shadow-[8px_8px_0px_0px_#0D0D0D]">
                <div className="border-b-2 border-[#3D3D3D] pb-4">
                  <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                    // DIREKTNACHRICHT AN ZENTRALE
                  </span>
                  <h3 className="mt-1 text-2xl font-black uppercase text-[#E8E6E1]">
                    {t.contact.formTitle}
                  </h3>
                  <p className="mt-1 text-xs font-mono-tech text-[#A3A09A]">
                    {t.contact.formSubtitle}
                  </p>
                </div>

                {contactSubmitted && (
                  <div className="mt-6 border-2 border-[#E5A000] bg-[#1A1A1A] p-4 font-mono-tech text-xs font-bold text-[#E5A000]">
                    {t.contact.successMessage}
                  </div>
                )}

                <form onSubmit={handleQuickContactSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3.5 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.contact.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3.5 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3.5 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 border-2 border-[#3D3D3D] bg-[#1A1A1A] p-4 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={contactPrivacy}
                      onChange={(e) => setContactPrivacy(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#D9531E]"
                    />
                    <span className="text-xs leading-relaxed text-[#A3A09A]">
                      {t.contact.privacyText}{' '}
                      <button
                        type="button"
                        onClick={() => setActiveLegalModal('privacy')}
                        className="font-bold text-[#D9531E] underline"
                      >
                        Datenschutzerklärung
                      </button>
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="btn-steel-primary inline-flex items-center gap-2.5 px-8 py-4 text-sm"
                    >
                      <Send className="h-4 w-4 stroke-[2.5]" />
                      <span>{t.contact.submitBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleQuickContactWhatsapp}
                      className="btn-steel-yellow inline-flex items-center gap-2.5 px-6 py-4 text-sm"
                    >
                      <MessageSquare className="h-4 w-4 stroke-[2.5]" />
                      <span>{t.contact.submitWhatsappAlt}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-2 border-[#525252] bg-[#141414] text-[#A3A09A]">
        <div className="h-1.5 w-full bg-hazard-stripe" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center border-2 border-[#D9531E] bg-[#1A1A1A] p-1.5">
                  <img
                    src="/images/logo-icon.png"
                    alt="Bektas Bau GmbH"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-display text-lg font-black uppercase text-[#E8E6E1]">
                    BEKTAS <span className="text-[#D9531E]">BAU</span> GMBH
                  </div>
                  <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#E5A000] uppercase">
                    INDIVIDUELLE LÖSUNGEN
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#A3A09A]">{t.footer.description}</p>
              <div className="border-2 border-[#2E2E2E] bg-[#1A1A1A] p-3 font-mono-tech text-xs text-[#E8E6E1]">
                {COMPANY_INFO.registerCourt} // {COMPANY_INFO.registerNumber} // GF:{' '}
                {COMPANY_INFO.ceo}
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#D9531E]">
                // {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2 font-mono-tech text-xs font-bold uppercase">
                <li>
                  <a href="#home" className="hover:text-[#E8E6E1]">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E8E6E1]">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E8E6E1]">
                    {t.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#E8E6E1]">
                    {t.nav.gallery}
                  </a>
                </li>
                <li>
                  <a href="#inquiry" className="hover:text-[#E8E6E1]">
                    {t.nav.inquiry}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E8E6E1]">
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Core Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#D9531E]">
                // {t.footer.servicesTitle}
              </h4>
              <ul className="space-y-2 text-xs font-bold uppercase">
                {t.servicesSection.items.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <a href="#services" className="hover:text-[#E8E6E1] line-clamp-1">
                      {s.code} — {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact & Legal Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#D9531E]">
                // {t.footer.legalTitle}
              </h4>
              <div className="space-y-1.5 font-mono-tech text-xs text-[#A3A09A]">
                <p className="font-bold text-[#E8E6E1] uppercase">{COMPANY_INFO.name}</p>
                <p>{COMPANY_INFO.street}</p>
                <p>{COMPANY_INFO.zipCity}</p>
                <p className="pt-2">
                  TEL:{' '}
                  <a
                    href={`tel:${COMPANY_INFO.phoneIntl}`}
                    className="font-bold text-[#E8E6E1] hover:text-[#D9531E]"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  MAIL:{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.emailPrimary}`}
                    className="font-bold text-[#D9531E] hover:underline"
                  >
                    {COMPANY_INFO.emailPrimary}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Links Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-2 border-[#2E2E2E] pt-8 font-mono-tech text-xs sm:flex-row">
            <p className="uppercase">
              © {new Date().getFullYear()} {COMPANY_INFO.name}. {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveLegalModal('imprint')}
                className="border border-[#3D3D3D] bg-[#1E1E1E] px-3 py-1.5 font-bold uppercase text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
              >
                {t.footer.imprint}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="border border-[#3D3D3D] bg-[#1E1E1E] px-3 py-1.5 font-bold uppercase text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('cookies')}
                className="border border-[#3D3D3D] bg-[#1E1E1E] px-3 py-1.5 font-bold uppercase text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
              >
                {t.footer.cookies}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Rectangular Steel WhatsApp Block (Bottom Right — 0px radius) */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Kontakt per WhatsApp"
        className="btn-steel-yellow fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3.5 text-xs"
      >
        <MessageSquare className="h-5 w-5 stroke-[2.5]" />
        <span className="hidden sm:inline font-mono-tech font-black">WHATSAPP DIREKT</span>
      </a>

      {/* DSGVO Cookie Block (Sharp Industrial Panel) */}
      {!cookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-[#D9531E] bg-[#161616] p-5 shadow-[0px_-8px_0px_0px_#0D0D0D]">
          <div className="mx-auto max-w-7xl sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="space-y-1">
              <h4 className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                // {t.cookieBanner.title}
              </h4>
              <p className="text-xs leading-relaxed text-[#A3A09A]">
                {t.cookieBanner.text}{' '}
                <button
                  type="button"
                  onClick={() => setActiveLegalModal('privacy')}
                  className="font-bold text-[#E8E6E1] underline"
                >
                  {t.footer.privacy}
                </button>
              </p>
            </div>
            <div className="mt-4 flex shrink-0 items-center gap-3 sm:mt-0">
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem('bektas_cookie_consent', 'essential');
                  setCookieConsent(true);
                }}
                className="btn-steel-secondary px-4 py-2.5 text-xs"
              >
                {t.cookieBanner.essentialOnly}
              </button>
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem('bektas_cookie_consent', 'accepted');
                  setCookieConsent(true);
                }}
                className="btn-steel-primary px-5 py-2.5 text-xs"
              >
                {t.cookieBanner.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legal Modals */}
      <LegalModals activeModal={activeLegalModal} onClose={() => setActiveLegalModal(null)} />
    </div>
  );
}

export default App;
