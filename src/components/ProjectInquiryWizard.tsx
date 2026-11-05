import React, { useState, useEffect } from 'react';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Send,
  MessageCircle,
  Copy,
  CheckCircle2,
  ClipboardList,
  MapPin,
  CalendarClock,
  FileText,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, Language, translations } from '../data/translations';
import { LegalModalType } from './LegalModals';

interface ProjectInquiryWizardProps {
  lang: Language;
  preselectedService: string | null;
  onOpenLegal: (modal: LegalModalType) => void;
}

export const ProjectInquiryWizard: React.FC<ProjectInquiryWizardProps> = ({
  lang,
  preselectedService,
  onOpenLegal,
}) => {
  const t = translations[lang].inquiry;

  const [step, setStep] = useState<number>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(['reinforcing_steel', 'building_construction']);
  const [region, setRegion] = useState<string>(t.step2.regions[1]);
  const [scope, setScope] = useState<string>(t.step2.scopes[0]);
  const [customLocation, setCustomLocation] = useState<string>('');
  const [timeline, setTimeline] = useState<string>(t.step3.timelines[1]);
  const [volume, setVolume] = useState<string>('');
  const [selectedDocs, setSelectedDocs] = useState<string[]>([t.step4.docs[0]]);
  const [notes, setNotes] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Sync defaults when language changes
  useEffect(() => {
    setRegion(t.step2.regions[1]);
    setScope(t.step2.scopes[0]);
    setTimeline(t.step3.timelines[1]);
    setSelectedDocs([t.step4.docs[0]]);
  }, [lang]);

  // Handle preselected service from service cards
  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
      setStep(1);
    }
  }, [preselectedService]);

  const toggleService = (key: string) => {
    setErrorMsg(null);
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleDoc = (doc: string) => {
    setSelectedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const getSelectedServiceLabels = () => {
    return t.step1.options
      .filter((o) => selectedServices.includes(o.key))
      .map((o) => o.label);
  };

  const buildSummaryText = () => {
    const servicesList = getSelectedServiceLabels().join(', ');
    return [
      `=== PROJEKTANFRAGE | BEKTAS BAU GMBH ===`,
      `1. Bauleistungen: ${servicesList}`,
      `2. Region: ${region}${customLocation ? ` (${customLocation})` : ''}`,
      `3. Einsatzart: ${scope}`,
      `4. Ausführungsbeginn: ${timeline}`,
      volume ? `5. Geschätzter Umfang: ${volume}` : null,
      `6. Unterlagen: ${selectedDocs.join(', ') || '-'}`,
      notes ? `7. Projektbeschreibung: ${notes}` : null,
      `----------------------------------------`,
      company ? `Firma: ${company}` : null,
      `Ansprechpartner: ${name}`,
      `E-Mail: ${email}`,
      `Telefon: ${phone}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1 && selectedServices.length === 0) {
      setErrorMsg(t.validationService);
      return;
    }
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setErrorMsg(null);
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const validateFinalStep = () => {
    if (!name.trim() || (!email.trim() && !phone.trim()) || !privacyAccepted) {
      setErrorMsg(t.validationContact);
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const handleSendEmail = () => {
    if (!validateFinalStep()) return;
    const subject = encodeURIComponent(
      `Projektanfrage: ${getSelectedServiceLabels().slice(0, 2).join(', ')} - ${company || name}`
    );
    const body = encodeURIComponent(buildSummaryText());
    window.location.href = `mailto:${COMPANY_INFO.emailPrimary}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsapp = () => {
    if (!validateFinalStep()) return;
    const text = encodeURIComponent(buildSummaryText());
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const progressPercentage = step * 20;

  const stepIcons = [
    { num: 1, icon: ClipboardList },
    { num: 2, icon: MapPin },
    { num: 3, icon: CalendarClock },
    { num: 4, icon: FileText },
    { num: 5, icon: UserCheck },
  ];

  return (
    <section id="inquiry" className="relative overflow-hidden bg-zinc-900 py-24 border-y border-zinc-800/80">
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Explanation & Trust Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E87700]/40 bg-[#E87700]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#E87700] uppercase">
              <ClipboardList className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
              {t.title}
            </h2>

            <p className="text-base leading-relaxed text-zinc-300">
              {t.subtitle}
            </p>

            {/* Live Selection Preview Box */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <span className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400">
                  STATUS • KONFIGURATOR
                </span>
                <span className="rounded-full bg-[#E87700]/20 px-3 py-0.5 font-mono-tech text-xs font-bold text-[#E87700]">
                  {progressPercentage}%
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <span className="text-xs font-semibold text-zinc-400 uppercase block">
                    Gewählte Bauleistungen ({selectedServices.length}):
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {getSelectedServiceLabels().length > 0 ? (
                      getSelectedServiceLabels().map((lbl, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 rounded-md border border-[#E87700]/30 bg-[#E87700]/10 px-2.5 py-1 text-xs font-medium text-amber-200"
                        >
                          <Check className="h-3 w-3 text-[#E87700]" />
                          {lbl}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs italic text-zinc-500">—</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800/80">
                  <div>
                    <span className="text-xs text-zinc-400 block">Region:</span>
                    <span className="font-medium text-zinc-200 text-xs">{region}</span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 block">Zeitplan:</span>
                    <span className="font-medium text-zinc-200 text-xs">{timeline}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-zinc-900/90 p-4 border border-zinc-800/80">
                <p className="text-xs text-zinc-400">
                  Direkter Telefonkontakt für eilige Ausschreibungen:
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phoneIntl}`}
                  className="mt-1 inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#E87700] transition"
                >
                  <span>Tel: {COMPANY_INFO.phoneDisplay}</span>
                  <span className="text-xs font-normal text-zinc-400">({COMPANY_INFO.hoursDe})</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 5-Step Wizard Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-zinc-700/80 bg-zinc-950 p-6 shadow-2xl sm:p-10">
              {/* Top Progress Bar & Step Indicators */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 mb-3">
                  <span>
                    {t.stepLabel} {step} {t.ofLabel} 5
                  </span>
                  <span className="font-mono-tech text-[#E87700] font-bold">{progressPercentage}%</span>
                </div>

                {/* Progress Track */}
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E87700] to-amber-500 transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>

                {/* Step Pills */}
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {stepIcons.map(({ num, icon: Icon }) => {
                    const isActive = step === num;
                    const isCompleted = step > num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => {
                          if (num === 1 || selectedServices.length > 0) {
                            setErrorMsg(null);
                            setStep(num);
                          }
                        }}
                        className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition border ${
                          isActive
                            ? 'border-[#E87700] bg-[#E87700]/15 text-white'
                            : isCompleted
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                            : 'border-zinc-800 bg-zinc-900/60 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {isCompleted ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                        <span className="hidden sm:inline">0{num}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
                  <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* STEP 1: Services Selection */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-white">{t.step1.question}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{t.step1.hint}</p>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {t.step1.options.map((option) => {
                      const checked = selectedServices.includes(option.key);
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => toggleService(option.key)}
                          className={`group flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                            checked
                              ? 'border-[#E87700] bg-[#E87700]/12 text-white shadow-sm'
                              : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                              checked
                                ? 'border-[#E87700] bg-[#E87700] text-white'
                                : 'border-zinc-600 bg-zinc-950 group-hover:border-zinc-400'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-sm font-medium leading-snug">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Location & Collaboration Mode */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white">{t.step2.question}</h3>

                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step2.regionLabel}
                    </label>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {t.step2.regions.map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setRegion(reg)}
                          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                            region === reg
                              ? 'border-[#E87700] bg-[#E87700]/15 text-white'
                              : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                              region === reg ? 'border-[#E87700]' : 'border-zinc-600'
                            }`}
                          >
                            {region === reg && <div className="h-2 w-2 rounded-full bg-[#E87700]" />}
                          </div>
                          <span>{reg}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={customLocation}
                      onChange={(e) => setCustomLocation(e.target.value)}
                      placeholder={t.step2.locationPlaceholder}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step2.scopeLabel}
                    </label>
                    <div className="grid gap-2.5">
                      {t.step2.scopes.map((sc) => (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => setScope(sc)}
                          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                            scope === sc
                              ? 'border-[#E87700] bg-[#E87700]/15 text-white'
                              : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                              scope === sc ? 'border-[#E87700]' : 'border-zinc-600'
                            }`}
                          >
                            {scope === sc && <div className="h-2 w-2 rounded-full bg-[#E87700]" />}
                          </div>
                          <span>{sc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Timeline & Scope */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white">{t.step3.question}</h3>

                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step3.timelineLabel}
                    </label>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {t.step3.timelines.map((tl) => (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setTimeline(tl)}
                          className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                            timeline === tl
                              ? 'border-[#E87700] bg-[#E87700]/15 text-white'
                              : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                              timeline === tl ? 'border-[#E87700]' : 'border-zinc-600'
                            }`}
                          >
                            {timeline === tl && <div className="h-2 w-2 rounded-full bg-[#E87700]" />}
                          </div>
                          <span>{tl}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step3.volumeLabel}
                    </label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      placeholder={t.step3.volumePlaceholder}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Documents & Project Description */}
              {step === 4 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white">{t.step4.question}</h3>

                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step4.docsLabel}
                    </label>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {t.step4.docs.map((doc) => {
                        const checked = selectedDocs.includes(doc);
                        return (
                          <button
                            key={doc}
                            type="button"
                            onClick={() => toggleDoc(doc)}
                            className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                              checked
                                ? 'border-[#E87700] bg-[#E87700]/15 text-white'
                                : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                checked ? 'border-[#E87700] bg-[#E87700] text-white' : 'border-zinc-600'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                            </div>
                            <span>{doc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {t.step4.notesLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.step4.notesPlaceholder}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Contact Info & Direct Multi-Channel Send */}
              {step === 5 && (
                <div className="space-y-5">
                  <h3 className="text-xl font-bold text-white">{t.step5.question}</h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.step5.companyLabel}
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.step5.companyPlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.step5.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.step5.namePlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.step5.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.step5.emailPlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                        {t.step5.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.step5.phonePlaceholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#E87700] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Privacy Consent Checkbox */}
                  <label className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-zinc-600 accent-[#E87700]"
                    />
                    <span className="text-xs leading-relaxed text-zinc-400">
                      {t.step5.privacyConsent}{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="font-semibold text-[#E87700] underline hover:text-amber-400"
                      >
                        Datenschutzerklärung
                      </button>
                    </span>
                  </label>

                  {/* Action Buttons: Email, WhatsApp, Copy */}
                  <div className="grid gap-3 pt-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="flex items-center justify-center gap-2.5 rounded-xl bg-[#E87700] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#E87700]/25 transition hover:bg-[#ff8c1a]"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.submitEmailBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSendWhatsapp}
                      className="flex items-center justify-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-600/20 px-5 py-4 text-sm font-bold text-emerald-300 transition hover:bg-emerald-600/30 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t.submitWhatsappBtn}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
                    >
                      {copied ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span className="text-emerald-400">{t.copiedToast}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.copySummaryBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom Navigation Buttons (Back / Further) */}
              <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-6">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
                    step === 1
                      ? 'cursor-not-allowed border-zinc-800/60 text-zinc-600'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500 hover:text-white'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.backBtn}</span>
                </button>

                {step < 5 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E87700] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#E87700]/25 transition hover:bg-[#ff8c1a]"
                  >
                    <span>{t.nextBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
