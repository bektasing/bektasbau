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
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  HardHat,
  MessageCircle,
  Maximize2,
  ChevronRight,
  ExternalLink,
  Building2,
  Sparkles,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, GalleryItem, Language, translations } from './data/translations';
import { LegalModals, LegalModalType } from './components/LegalModals';
import { ProjectInquiryWizard } from './components/ProjectInquiryWizard';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('bektas_lang');
    return (saved === 'de' || saved === 'en' || saved === 'tr') ? saved : 'de';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const filteredGallery =
    galleryFilter === 'all'
      ? t.gallery.items
      : t.gallery.items.filter((item) => item.category === galleryFilter);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Top Utility Bar */}
      <div className="border-b border-zinc-800/80 bg-zinc-950/95 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="https://maps.google.com/?q=Berliner+Straße+56,+44143+Dortmund"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E87700]" />
              <span>
                {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}
              </span>
            </a>
            <span className="hidden md:flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E87700]" />
              <span>
                {lang === 'de'
                  ? COMPANY_INFO.hoursDe
                  : lang === 'en'
                  ? COMPANY_INFO.hoursEn
                  : COMPANY_INFO.hoursTr}
              </span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
              <Globe className="h-3 w-3 text-[#E87700]" />
              {t.nav.topBarRegion}
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneIntl}`}
              className="flex items-center gap-1.5 font-semibold text-zinc-200 hover:text-[#E87700] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#E87700]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emailPrimary}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#E87700] transition"
            >
              <Mail className="h-3.5 w-3.5 text-[#E87700]" />
              <span>{COMPANY_INFO.emailPrimary}</span>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-0.5">
              {(['de', 'en', 'tr'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase transition ${
                    lang === l
                      ? 'bg-[#E87700] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'border-b border-zinc-800/90 bg-zinc-950/90 backdrop-blur-md shadow-xl py-3'
            : 'bg-zinc-950/75 backdrop-blur-sm py-4 border-b border-zinc-900'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3.5 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 p-1.5 shadow-inner group-hover:border-[#E87700]/60 transition">
              <img
                src="/images/logo-icon.png"
                alt="Bektas Bau GmbH Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl leading-none">
                BEKTAS <span className="text-[#E87700]">BAU</span>{' '}
                <span className="font-semibold text-zinc-400 text-sm">GmbH</span>
              </span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.22em] text-[#E87700] uppercase">
                INDIVIDUELLE LÖSUNGEN
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
            <a href="#home" className="hover:text-[#E87700] transition">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-[#E87700] transition">
              {t.nav.about}
            </a>
            <a href="#services" className="hover:text-[#E87700] transition">
              {t.nav.services}
            </a>
            <a href="#gallery" className="hover:text-[#E87700] transition">
              {t.nav.gallery}
            </a>
            <a href="#inquiry" className="hover:text-[#E87700] transition">
              {t.nav.inquiry}
            </a>
            <a href="#contact" className="hover:text-[#E87700] transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-emerald-500/50 hover:text-emerald-400"
              title="WhatsApp"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E87700] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#E87700]/25 transition hover:bg-[#ff8c1a]"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menü öffnen"
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-800 bg-zinc-950 px-4 pt-4 pb-6 space-y-3">
            <div className="grid gap-2 text-base font-medium text-zinc-200">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.home}
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.about}
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.services}
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#inquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.inquiry}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                {t.nav.contact}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-3 text-xs font-bold text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="#inquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#E87700] py-3 text-xs font-bold text-white"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden">
        {/* Background Real Construction Site Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.jpg"
            alt="Bektas Bau GmbH Baustelle Dortmund"
            className="h-full w-full object-cover object-center scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
          <div className="bg-blueprint-grid absolute inset-0 opacity-50" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-24">
          <div className="max-w-3xl space-y-6">
            {/* Engineering Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E87700]/40 bg-zinc-950/80 px-4 py-1.5 text-xs font-bold tracking-wider text-[#E87700] backdrop-blur-md">
              <HardHat className="h-4 w-4 shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              {t.hero.titleMain}{' '}
              <span className="bg-gradient-to-r from-[#E87700] to-amber-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
              <span className="mt-2 block text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-200">
                {t.hero.titleSub}
              </span>
            </h1>

            {/* Lead Paragraph */}
            <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-3 rounded-xl bg-[#E87700] px-7 py-4 text-base font-bold text-white shadow-xl shadow-[#E87700]/25 transition hover:bg-[#ff8c1a] hover:-translate-y-0.5"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-4 text-base font-semibold text-white backdrop-blur-md transition hover:border-zinc-500 hover:bg-zinc-800"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-5 py-4 text-sm font-semibold text-emerald-300 backdrop-blur-md transition hover:bg-emerald-900/60 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Engineering Stats Bar */}
        <div className="relative z-10 border-t border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.hero.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 border-l-2 border-[#E87700] pl-4"
                >
                  <div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm font-bold text-zinc-200 mt-0.5">{stat.label}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US ("ÜBER UNS") SECTION */}
      <section id="about" className="relative py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Real Bektas Bau Project Collage */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
                  <img
                    src="/images/img3.jpg"
                    alt="Bektas Bau Turmbau Gleitschalung"
                    className="h-72 sm:h-80 w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 h-44 shadow-xl">
                    <img
                      src="/images/img1.jpg"
                      alt="Bektas Bau Baustahlverlegung"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#E87700]/40 bg-gradient-to-br from-[#E87700]/20 to-zinc-900 p-4">
                    <Award className="h-7 w-7 text-[#E87700] mb-1.5" />
                    <span className="font-display text-xl font-extrabold text-white">Meisterbetrieb</span>
                    <span className="text-xs text-zinc-300 mt-0.5">
                      Eisen-, Schalungs- & Betonbau
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-5 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 h-48 shadow-xl">
                  <img
                    src="/images/img4.jpg"
                    alt="Bektas Bau Wasseraufbereitungsanlage Rundbehälter"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="col-span-7 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 h-48 shadow-xl relative">
                  <img
                    src="/images/img2.jpg"
                    alt="Bektas Bau Brückenbau Kranmontage"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent flex items-end p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <Users className="h-4 w-4 text-[#E87700]" />
                      <span>60+ Fachkräfte im nationalen & internationalen Einsatz</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Registration Banner */}
              <div className="flex items-center justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/70 px-5 py-3.5 text-xs">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#E87700] shrink-0" />
                  <div>
                    <div className="font-bold text-white">{t.about.certBannerTitle}</div>
                    <div className="text-zinc-400">{t.about.certBannerSub}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegalModal('imprint')}
                  className="text-[#E87700] font-semibold hover:underline shrink-0 ml-2"
                >
                  Impressum →
                </button>
              </div>
            </div>

            {/* Right Column: Company Profile & Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E87700]/40 bg-[#E87700]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#E87700] uppercase">
                <Building2 className="h-3.5 w-3.5" />
                <span>{t.about.eyebrow}</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
                {t.about.title}
              </h2>

              <p className="text-base font-semibold text-zinc-200 leading-relaxed border-l-4 border-[#E87700] pl-4">
                {t.about.lead}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {t.about.p1}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {t.about.p2}
              </p>

              {/* 4 Value Pillars */}
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {t.about.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-4 transition hover:border-[#E87700]/50"
                  >
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <CheckCircle2 className="h-4 w-4 text-[#E87700] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES ("LEISTUNGEN") SECTION */}
      <section id="services" className="relative py-24 bg-zinc-900/70 border-t border-zinc-800/80">
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E87700]/40 bg-[#E87700]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#E87700] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.servicesSection.eyebrow}</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.servicesSection.title}
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed">
              {t.servicesSection.subtitle}
            </p>
          </div>

          {/* 8 Service Cards Grid */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.servicesSection.items.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-[#E87700]/60 hover:shadow-2xl hover:shadow-[#E87700]/10"
              >
                <div>
                  {/* Card Image Header */}
                  <div className="relative h-44 overflow-hidden bg-zinc-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-lg bg-zinc-950/90 px-2.5 py-1 font-mono-tech text-xs font-bold text-[#E87700] border border-zinc-800">
                        {service.code}
                      </span>
                      <span className="rounded-lg bg-[#E87700] px-2.5 py-1 text-[11px] font-bold text-white">
                        {service.badge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#E87700] transition leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-zinc-800/80 pt-3">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E87700]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectServiceForInquiry(service.formCategoryKey)}
                    className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-200 transition group-hover:border-[#E87700] group-hover:bg-[#E87700] group-hover:text-white"
                  >
                    <span>{t.servicesSection.inquireBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT WHATSAPP CTA BANNER (Upgraded from original site) */}
      <section className="bg-zinc-950 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-zinc-800 bg-gradient-to-r from-zinc-900 via-zinc-900 to-emerald-950/40 p-6 sm:p-8 lg:flex-row shadow-xl">
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <MessageCircle className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {COMPANY_INFO.name} • Direktkontakt
                </div>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {t.whatsappBanner.title}
                </h3>
                <p className="text-sm text-zinc-300 mt-1 max-w-2xl">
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
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg transition hover:bg-emerald-400 hover:text-zinc-950"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>{t.whatsappBanner.button}</span>
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY & REFERENCES SECTION */}
      <section id="gallery" className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E87700]/40 bg-[#E87700]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#E87700] uppercase">
                <span>{t.gallery.eyebrow}</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t.gallery.title}
              </h2>
              <p className="text-base text-zinc-300">
                {t.gallery.subtitle}
              </p>
            </div>

            {/* Category Filter Buttons */}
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
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    galleryFilter === key
                      ? 'bg-[#E87700] text-white shadow-md shadow-[#E87700]/25'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`group cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition hover:border-[#E87700]/60 ${
                  index === 0 && galleryFilter === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative h-72 sm:h-80 overflow-hidden bg-zinc-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-zinc-950/85 px-3 py-1 text-xs font-bold text-[#E87700] backdrop-blur-md border border-zinc-800">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/80 text-zinc-200 opacity-0 transition group-hover:opacity-100 border border-zinc-700">
                    <Maximize2 className="h-4 w-4" />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="text-xs font-mono-tech text-zinc-400">{item.location}</div>
                    <h3 className="mt-1 text-xl font-bold text-white group-hover:text-[#E87700] transition">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-3 inline-block rounded-md bg-zinc-950/80 px-2.5 py-1 font-mono-tech text-[11px] text-amber-300/90 border border-zinc-800">
                      {item.specs}
                    </div>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-5xl w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/90 text-white hover:bg-[#E87700] transition"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-8 bg-black flex items-center justify-center max-h-[75vh]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-zinc-950">
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-[#E87700]/15 px-3 py-1 text-xs font-bold text-[#E87700]">
                    {lightboxItem.categoryLabel}
                  </span>
                  <h3 className="text-2xl font-bold text-white">{lightboxItem.title}</h3>
                  <p className="text-xs font-mono-tech text-zinc-400">{lightboxItem.location}</p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {lightboxItem.description}
                  </p>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 font-mono-tech text-xs text-amber-300">
                    {lightboxItem.specs}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#inquiry"
                    onClick={() => setLightboxItem(null)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E87700] px-5 py-3 text-sm font-bold text-white hover:bg-[#ff8c1a] transition"
                  >
                    <span>Ähnliches Projekt anfragen</span>
                    <ArrowRight className="h-4 w-4" />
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
      <section id="contact" className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E87700]/40 bg-[#E87700]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#E87700] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              <span>{t.contact.eyebrow}</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="text-base text-zinc-300">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Cards & Interactive Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                  <MapPin className="h-6 w-6 text-[#E87700] mb-3" />
                  <h3 className="text-sm font-bold text-white">{t.contact.addressTitle}</h3>
                  <p className="mt-1 text-sm text-zinc-300 font-semibold">{COMPANY_INFO.name}</p>
                  <p className="text-sm text-zinc-400">{COMPANY_INFO.street}</p>
                  <p className="text-sm text-zinc-400">{COMPANY_INFO.zipCity}</p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                  <Phone className="h-6 w-6 text-[#E87700] mb-3" />
                  <h3 className="text-sm font-bold text-white">{t.contact.phoneTitle}</h3>
                  <a
                    href={`tel:${COMPANY_INFO.phoneIntl}`}
                    className="mt-1 block text-base font-extrabold text-white hover:text-[#E87700] transition"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-zinc-400">Direktwahl Zentrale Dortmund</p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                  <Mail className="h-6 w-6 text-[#E87700] mb-3" />
                  <h3 className="text-sm font-bold text-white">{t.contact.emailTitle}</h3>
                  <a
                    href={`mailto:${COMPANY_INFO.emailPrimary}`}
                    className="mt-1 block text-sm font-bold text-[#E87700] hover:underline break-all"
                  >
                    {COMPANY_INFO.emailPrimary}
                  </a>
                  <p className="mt-1 text-xs text-zinc-400">{COMPANY_INFO.emailSecondary}</p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                  <Clock className="h-6 w-6 text-[#E87700] mb-3" />
                  <h3 className="text-sm font-bold text-white">{t.contact.hoursTitle}</h3>
                  <p className="mt-1 text-sm font-semibold text-zinc-200">
                    {lang === 'de'
                      ? COMPANY_INFO.hoursDe
                      : lang === 'en'
                      ? COMPANY_INFO.hoursEn
                      : COMPANY_INFO.hoursTr}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">Termine nach Vereinbarung</p>
                </div>
              </div>

              {/* Embedded Map of Berliner Straße 56, 44143 Dortmund */}
              <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
                <iframe
                  title="Bektas Bau GmbH Standort Dortmund"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=7.4795%2C51.5092%2C7.4995%2C51.5192&layer=mapnik&marker=51.5142%2C7.4895"
                  className="h-60 w-full border-0 grayscale contrast-125 opacity-90"
                  loading="lazy"
                />
                <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-t border-zinc-800">
                  <span className="text-xs text-zinc-300 font-medium">
                    Berliner Straße 56, 44143 Dortmund
                  </span>
                  <a
                    href="https://maps.google.com/?q=Berliner+Straße+56,+44143+Dortmund"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E87700] hover:underline"
                  >
                    <span>{t.contact.routeBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Classic Direct Contact Form (matching /kontakt/) */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-10 shadow-xl">
                <h3 className="text-2xl font-bold text-white">{t.contact.formTitle}</h3>
                <p className="mt-1 text-sm text-zinc-400">{t.contact.formSubtitle}</p>

                {contactSubmitted && (
                  <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                    {t.contact.successMessage}
                  </div>
                )}

                <form onSubmit={handleQuickContactSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.contact.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={contactPrivacy}
                      onChange={(e) => setContactPrivacy(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-zinc-700 accent-[#E87700]"
                    />
                    <span className="text-xs leading-relaxed text-zinc-400">
                      {t.contact.privacyText}{' '}
                      <button
                        type="button"
                        onClick={() => setActiveLegalModal('privacy')}
                        className="font-semibold text-[#E87700] underline"
                      >
                        Datenschutzerklärung
                      </button>
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E87700] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#E87700]/25 transition hover:bg-[#ff8c1a]"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.contact.submitBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleQuickContactWhatsapp}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <MessageCircle className="h-4 w-4" />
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
      <footer className="border-t border-zinc-800 bg-black text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo-icon.png"
                  alt="Bektas Bau GmbH"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <div className="font-display text-lg font-extrabold text-white">
                    BEKTAS <span className="text-[#E87700]">BAU</span> GmbH
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] text-[#E87700] uppercase">
                    INDIVIDUELLE LÖSUNGEN
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">
                {t.footer.description}
              </p>
              <div className="text-xs font-mono-tech text-zinc-500">
                {COMPANY_INFO.registerCourt} • {COMPANY_INFO.registerNumber} • GF: {COMPANY_INFO.ceo}
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#E87700] transition">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E87700] transition">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E87700] transition">
                    {t.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#E87700] transition">
                    {t.nav.gallery}
                  </a>
                </li>
                <li>
                  <a href="#inquiry" className="hover:text-[#E87700] transition">
                    {t.nav.inquiry}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E87700] transition">
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Core Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.servicesTitle}
              </h4>
              <ul className="space-y-2 text-sm">
                {t.servicesSection.items.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <a href="#services" className="hover:text-[#E87700] transition line-clamp-1">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact & Legal Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {t.footer.legalTitle}
              </h4>
              <div className="space-y-1.5 text-sm text-zinc-300">
                <p className="font-bold text-white">{COMPANY_INFO.name}</p>
                <p>{COMPANY_INFO.street}</p>
                <p>{COMPANY_INFO.zipCity}</p>
                <p className="pt-1">
                  Tel:{' '}
                  <a href={`tel:${COMPANY_INFO.phoneIntl}`} className="text-white hover:text-[#E87700]">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  E-Mail:{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.emailPrimary}`}
                    className="text-[#E87700] hover:underline"
                  >
                    {COMPANY_INFO.emailPrimary}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Links Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 text-xs sm:flex-row">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.name}. {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveLegalModal('imprint')}
                className="hover:text-white underline-offset-4 hover:underline transition"
              >
                {t.footer.imprint}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="hover:text-white underline-offset-4 hover:underline transition"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('cookies')}
                className="hover:text-white underline-offset-4 hover:underline transition"
              >
                {t.footer.cookies}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Action Button (Bottom Right) */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Kontakt per WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 transition hover:scale-110 hover:bg-emerald-400"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* DSGVO Cookie Banner */}
      {!cookieConsent && (
        <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-zinc-700 bg-zinc-900/95 p-5 shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">{t.cookieBanner.title}</h4>
            <p className="text-xs leading-relaxed text-zinc-300">
              {t.cookieBanner.text}{' '}
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="font-semibold text-[#E87700] underline"
              >
                {t.footer.privacy}
              </button>
            </p>
          </div>
          <div className="mt-4 flex shrink-0 items-center gap-2.5 sm:mt-0">
            <button
              type="button"
              onClick={() => {
                localStorage.setItem('bektas_cookie_consent', 'essential');
                setCookieConsent(true);
              }}
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 transition"
            >
              {t.cookieBanner.essentialOnly}
            </button>
            <button
              type="button"
              onClick={() => {
                localStorage.setItem('bektas_cookie_consent', 'accepted');
                setCookieConsent(true);
              }}
              className="rounded-xl bg-[#E87700] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#ff8c1a] transition"
            >
              {t.cookieBanner.acceptAll}
            </button>
          </div>
        </div>
      )}

      {/* Legal Modals (Impressum, Datenschutz, Cookies) */}
      <LegalModals activeModal={activeLegalModal} onClose={() => setActiveLegalModal(null)} />
    </div>
  );
}

export default App;
