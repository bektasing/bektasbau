import React, { useState, useEffect } from 'react';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Send,
  MessageSquare,
  Copy,
  CheckSquare,
  ClipboardList,
  MapPin,
  CalendarClock,
  FileText,
  UserCheck,
  AlertTriangle,
  Phone,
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
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'reinforcing_steel',
    'building_construction',
  ]);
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

  useEffect(() => {
    setRegion(t.step2.regions[1]);
    setScope(t.step2.scopes[0]);
    setTimeline(t.step3.timelines[1]);
    setSelectedDocs([t.step4.docs[0]]);
  }, [lang]);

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
      `=== PROJEKTANFRAGE // BEKTAS BAU GMBH ===`,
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
    window.open(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const progressPercentage = step * 20;

  const stepMeta = [
    { num: 1, code: '01', icon: ClipboardList },
    { num: 2, code: '02', icon: MapPin },
    { num: 3, code: '03', icon: CalendarClock },
    { num: 4, code: '04', icon: FileText },
    { num: 5, code: '05', icon: UserCheck },
  ];

  return (
    <section
      id="inquiry"
      className="relative bg-[#1E1E1E] py-24 border-y-2 border-[#3D3D3D] bg-structural-grid"
    >
      {/* Top Hazard Accent Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#3D3D3D] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-[#D9531E] bg-[#1A1A1A] px-3 py-1 font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
              <span>[ SEKTION 04 // {t.eyebrow} ]</span>
            </div>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#E8E6E1] sm:text-5xl">
              {t.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm font-medium text-[#A3A09A] border-l-4 border-[#D9531E] pl-4">
            {t.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Technical Specification Sheet */}
          <div className="lg:col-span-4 border-2 border-[#3D3D3D] bg-[#1A1A1A] shadow-[6px_6px_0px_0px_#0D0D0D]">
            <div className="flex items-center justify-between border-b-2 border-[#3D3D3D] bg-[#242424] px-5 py-3.5">
              <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#E8E6E1]">
                BAUAKTE // SPEZIFIKATION
              </span>
              <span className="border border-[#E5A000] bg-[#E5A000] px-2 py-0.5 font-mono-tech text-xs font-black text-[#111111]">
                {progressPercentage}%
              </span>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#A3A09A] block mb-2">
                  GEWÄHLTE GEWERKE ({selectedServices.length}):
                </span>
                <div className="flex flex-col gap-1.5">
                  {getSelectedServiceLabels().length > 0 ? (
                    getSelectedServiceLabels().map((lbl, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 border border-[#3D3D3D] bg-[#222222] px-3 py-2 text-xs font-bold text-[#E8E6E1]"
                      >
                        <span className="h-2 w-2 bg-[#D9531E] shrink-0" />
                        <span>{lbl}</span>
                      </div>
                    ))
                  ) : (
                    <div className="border border-dashed border-[#525252] p-3 font-mono-tech text-xs text-[#A3A09A]">
                      KEINE AUSWAHL
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t-2 border-[#3D3D3D] pt-4 font-mono-tech text-xs">
                <div className="border border-[#3D3D3D] bg-[#222222] p-3">
                  <span className="text-[10px] text-[#A3A09A] uppercase block">EINSATZGEBIET:</span>
                  <span className="font-bold text-[#E8E6E1] mt-0.5 block">{region}</span>
                </div>
                <div className="border border-[#3D3D3D] bg-[#222222] p-3">
                  <span className="text-[10px] text-[#A3A09A] uppercase block">AUSFÜHRUNGSSTART:</span>
                  <span className="font-bold text-[#E5A000] mt-0.5 block">{timeline}</span>
                </div>
              </div>

              {/* Direct Emergency / Tender Phone Block */}
              <div className="border-2 border-[#525252] bg-[#222222] p-4">
                <div className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#D9531E]">
                  DIREKTLEITUNG VERGABE & DISPOSITION
                </div>
                <a
                  href={`tel:${COMPANY_INFO.phoneIntl}`}
                  className="mt-1.5 flex items-center gap-2 font-mono-tech text-lg font-black text-[#E8E6E1] hover:text-[#D9531E]"
                >
                  <Phone className="h-4 w-4 text-[#D9531E]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <div className="mt-1 font-mono-tech text-[11px] text-[#A3A09A]">
                  {COMPANY_INFO.hoursDe}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heavy 5-Step Configurator Block */}
          <div className="lg:col-span-8 border-2 border-[#525252] bg-[#222222] shadow-[8px_8px_0px_0px_#0D0D0D]">
            {/* Top Step Matrix Bar */}
            <div className="grid grid-cols-5 border-b-2 border-[#525252] bg-[#1A1A1A]">
              {stepMeta.map(({ num, code, icon: Icon }) => {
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
                    className={`flex items-center justify-center gap-2 border-r-2 last:border-r-0 border-[#3D3D3D] py-4 font-mono-tech text-xs font-bold uppercase transition-none ${
                      isActive
                        ? 'bg-[#D9531E] text-[#111111]'
                        : isCompleted
                        ? 'bg-[#282828] text-[#E5A000] hover:bg-[#333333]'
                        : 'bg-[#1A1A1A] text-[#A3A09A] hover:bg-[#242424] hover:text-[#E8E6E1]'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 stroke-[3]" />
                    ) : (
                      <Icon className="h-4 w-4 stroke-[2.2]" />
                    )}
                    <span>
                      {t.stepLabel} {code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Segmented Block Progress Bar */}
            <div className="grid grid-cols-5 gap-1 bg-[#141414] p-1.5 border-b-2 border-[#3D3D3D]">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={`h-2 ${
                    n <= step ? 'bg-[#D9531E]' : 'bg-[#2A2A2A]'
                  }`}
                />
              ))}
            </div>

            <div className="p-6 sm:p-10">
              {/* Error Banner */}
              {errorMsg && (
                <div className="mb-6 flex items-center gap-3 border-2 border-[#E5A000] bg-[#1A1A1A] p-4 font-mono-tech text-xs font-bold text-[#E5A000] uppercase">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-[#E5A000]" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* STEP 1: Services */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="border-b-2 border-[#3D3D3D] pb-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      // POS. 01 — LEISTUNGSVERZEICHNIS
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-black uppercase text-[#E8E6E1]">
                      {t.step1.question}
                    </h3>
                    <p className="mt-1 font-mono-tech text-xs text-[#A3A09A] uppercase">
                      [{t.step1.hint}]
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {t.step1.options.map((option, idx) => {
                      const checked = selectedServices.includes(option.key);
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => toggleService(option.key)}
                          className={`flex items-start gap-3.5 border-2 p-4 text-left transition-none ${
                            checked
                              ? 'border-[#D9531E] bg-[#1A1A1A] text-[#E8E6E1] shadow-[4px_4px_0px_0px_#D9531E]'
                              : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
                              checked
                                ? 'border-[#D9531E] bg-[#D9531E] text-[#111111]'
                                : 'border-[#525252] bg-[#222222]'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3.5]" />}
                          </div>
                          <div>
                            <span className="font-mono-tech text-[10px] font-bold text-[#D9531E] block">
                              POS. {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm font-bold uppercase leading-snug block mt-0.5">
                              {option.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Region & Collaboration Scope */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="border-b-2 border-[#3D3D3D] pb-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      // POS. 02 — EINSATZORT & VERTRAGSART
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-black uppercase text-[#E8E6E1]">
                      {t.step2.question}
                    </h3>
                  </div>

                  <div>
                    <label className="mb-2.5 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step2.regionLabel}
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {t.step2.regions.map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setRegion(reg)}
                          className={`flex items-center gap-3 border-2 p-4 text-left text-sm font-bold uppercase transition-none ${
                            region === reg
                              ? 'border-[#D9531E] bg-[#D9531E] text-[#111111] shadow-[4px_4px_0px_0px_#0D0D0D]'
                              : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#E8E6E1] hover:border-[#E8E6E1]'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 border-2 flex items-center justify-center shrink-0 ${
                              region === reg ? 'border-[#111111] bg-[#111111]' : 'border-[#525252]'
                            }`}
                          >
                            {region === reg && <div className="h-1.5 w-1.5 bg-[#D9531E]" />}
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
                      className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3.5 font-mono-tech text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2.5 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step2.scopeLabel}
                    </label>
                    <div className="grid gap-3">
                      {t.step2.scopes.map((sc) => (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => setScope(sc)}
                          className={`flex items-center gap-3 border-2 p-4 text-left text-sm font-bold uppercase transition-none ${
                            scope === sc
                              ? 'border-[#D9531E] bg-[#1A1A1A] text-[#E8E6E1] shadow-[4px_4px_0px_0px_#D9531E]'
                              : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 border-2 flex items-center justify-center shrink-0 ${
                              scope === sc ? 'border-[#D9531E] bg-[#D9531E]' : 'border-[#525252]'
                            }`}
                          />
                          <span>{sc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Timeline */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="border-b-2 border-[#3D3D3D] pb-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      // POS. 03 — RAHMENTERMINPLAN
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-black uppercase text-[#E8E6E1]">
                      {t.step3.question}
                    </h3>
                  </div>

                  <div>
                    <label className="mb-2.5 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step3.timelineLabel}
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {t.step3.timelines.map((tl) => (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setTimeline(tl)}
                          className={`flex items-center gap-3 border-2 p-4 text-left text-sm font-bold uppercase transition-none ${
                            timeline === tl
                              ? 'border-[#D9531E] bg-[#D9531E] text-[#111111] shadow-[4px_4px_0px_0px_#0D0D0D]'
                              : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#E8E6E1] hover:border-[#E8E6E1]'
                          }`}
                        >
                          <div
                            className={`h-4 w-4 border-2 flex items-center justify-center shrink-0 ${
                              timeline === tl ? 'border-[#111111] bg-[#111111]' : 'border-[#525252]'
                            }`}
                          />
                          <span>{tl}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step3.volumeLabel}
                    </label>
                    <input
                      type="text"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      placeholder={t.step3.volumePlaceholder}
                      className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3.5 font-mono-tech text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Technical Docs & Notes */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="border-b-2 border-[#3D3D3D] pb-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      // POS. 04 — PLANUNGSUNTERLAGEN & BAUBESCHREIBUNG
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-black uppercase text-[#E8E6E1]">
                      {t.step4.question}
                    </h3>
                  </div>

                  <div>
                    <label className="mb-2.5 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step4.docsLabel}
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {t.step4.docs.map((doc) => {
                        const checked = selectedDocs.includes(doc);
                        return (
                          <button
                            key={doc}
                            type="button"
                            onClick={() => toggleDoc(doc)}
                            className={`flex items-start gap-3 border-2 p-4 text-left text-sm font-bold uppercase transition-none ${
                              checked
                                ? 'border-[#D9531E] bg-[#1A1A1A] text-[#E8E6E1] shadow-[4px_4px_0px_0px_#D9531E]'
                                : 'border-[#3D3D3D] bg-[#1A1A1A] text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
                                checked
                                  ? 'border-[#D9531E] bg-[#D9531E] text-[#111111]'
                                  : 'border-[#525252]'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[3.5]" />}
                            </div>
                            <span>{doc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono-tech text-xs font-bold uppercase tracking-wider text-[#A3A09A]">
                      {t.step4.notesLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.step4.notesPlaceholder}
                      className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 font-mono-tech text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Final Contact & Submission */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="border-b-2 border-[#3D3D3D] pb-4">
                    <span className="font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                      // POS. 05 — AUFTRAGGEBER & ÜBERMITTLUNG
                    </span>
                    <h3 className="mt-1 text-xl sm:text-2xl font-black uppercase text-[#E8E6E1]">
                      {t.step5.question}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.step5.companyLabel}
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.step5.companyPlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.step5.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.step5.namePlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.step5.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.step5.emailPlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-xs font-bold uppercase text-[#A3A09A]">
                        {t.step5.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.step5.phonePlaceholder}
                        className="w-full border-2 border-[#525252] bg-[#1A1A1A] px-4 py-3 text-sm text-[#E8E6E1] placeholder-[#6E6C68] focus:border-[#D9531E] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Privacy Consent Block */}
                  <label className="flex items-start gap-3 border-2 border-[#3D3D3D] bg-[#1A1A1A] p-4 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#D9531E]"
                    />
                    <span className="text-xs leading-relaxed text-[#A3A09A]">
                      {t.step5.privacyConsent}{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="font-bold text-[#D9531E] underline hover:text-[#E8E6E1]"
                      >
                        Datenschutzerklärung
                      </button>
                    </span>
                  </label>

                  {/* Submit Buttons */}
                  <div className="grid gap-4 pt-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="btn-steel-primary flex items-center justify-center gap-3 px-5 py-4 text-sm"
                    >
                      <Send className="h-4 w-4 stroke-[2.5]" />
                      <span>{t.submitEmailBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSendWhatsapp}
                      className="btn-steel-yellow flex items-center justify-center gap-3 px-5 py-4 text-sm"
                    >
                      <MessageSquare className="h-4 w-4 stroke-[2.5]" />
                      <span>{t.submitWhatsappBtn}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 border border-[#525252] bg-[#1A1A1A] px-3 py-2 font-mono-tech text-xs font-bold uppercase text-[#A3A09A] hover:border-[#E8E6E1] hover:text-[#E8E6E1]"
                    >
                      {copied ? (
                        <>
                          <CheckSquare className="h-4 w-4 text-[#E5A000]" />
                          <span className="text-[#E5A000]">{t.copiedToast}</span>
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

              {/* Bottom Navigation Bar */}
              <div className="mt-8 flex items-center justify-between border-t-2 border-[#3D3D3D] pt-6">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`inline-flex items-center gap-2 border-2 px-6 py-3.5 font-mono-tech text-xs font-bold uppercase transition-none ${
                    step === 1
                      ? 'cursor-not-allowed border-[#2E2E2E] bg-[#1A1A1A] text-[#525252]'
                      : 'btn-steel-secondary'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
                  <span>{t.backBtn}</span>
                </button>

                {step < 5 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-steel-primary inline-flex items-center gap-3 px-8 py-3.5 text-sm"
                  >
                    <span>{t.nextBtn}</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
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
