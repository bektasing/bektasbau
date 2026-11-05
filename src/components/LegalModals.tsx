import React from 'react';
import { X, ShieldCheck, Scale, Cookie, Building2, Phone, Mail, FileCheck2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/translations';

export type LegalModalType = 'imprint' | 'privacy' | 'cookies' | null;

interface LegalModalsProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeModal, onClose }) => {
  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border-2 border-[#D9531E] bg-[#1E1E1E] p-6 text-[#E8E6E1] shadow-[8px_8px_0px_0px_#0D0D0D] md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Schließen"
          className="sticky top-0 float-right flex h-10 w-10 items-center justify-center border-2 border-[#525252] bg-[#1A1A1A] text-[#E8E6E1] hover:border-[#D9531E] hover:bg-[#D9531E] hover:text-[#111111]"
        >
          <X className="h-5 w-5 stroke-[2.5]" />
        </button>

        {activeModal === 'imprint' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b-2 border-[#3D3D3D] pb-4">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[#D9531E] bg-[#D9531E] text-[#111111]">
                <Scale className="h-6 w-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
                  [ RECHTLICHE ANGABEN // § 5 DDG ]
                </span>
                <h2 className="text-2xl font-black uppercase tracking-tight text-[#E8E6E1]">
                  IMPRESSUM
                </h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border-2 border-[#3D3D3D] bg-[#1A1A1A] p-4">
                <div className="mb-2 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                  <Building2 className="h-4 w-4" />
                  <span>UNTERNEHMEN</span>
                </div>
                <p className="font-black uppercase text-[#E8E6E1]">{COMPANY_INFO.name}</p>
                <p className="text-sm text-[#A3A09A]">{COMPANY_INFO.street}</p>
                <p className="text-sm text-[#A3A09A]">{COMPANY_INFO.zipCity}</p>
                <p className="text-sm text-[#A3A09A]">{COMPANY_INFO.country}</p>
              </div>

              <div className="border-2 border-[#3D3D3D] bg-[#1A1A1A] p-4">
                <div className="mb-2 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                  <FileCheck2 className="h-4 w-4" />
                  <span>VERTRETUNG & REGISTER</span>
                </div>
                <p className="text-sm text-[#A3A09A]">
                  <strong className="text-[#E8E6E1] uppercase font-mono-tech text-xs block">
                    Geschäftsführer:
                  </strong>
                  {COMPANY_INFO.ceo}
                </p>
                <p className="mt-2 text-sm text-[#A3A09A]">
                  <strong className="text-[#E8E6E1] font-mono-tech text-xs uppercase">Registergericht:</strong>{' '}
                  {COMPANY_INFO.registerCourt}
                  <br />
                  <strong className="text-[#E8E6E1] font-mono-tech text-xs uppercase">Registernummer:</strong>{' '}
                  {COMPANY_INFO.registerNumber}
                </p>
              </div>
            </div>

            <div className="border-2 border-[#3D3D3D] bg-[#1A1A1A] p-4">
              <h3 className="mb-2 font-mono-tech text-xs font-bold uppercase text-[#D9531E]">
                DIREKTKONTAKT
              </h3>
              <div className="grid gap-2 font-mono-tech text-sm text-[#E8E6E1] sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#D9531E]" />
                  <span>TEL: {COMPANY_INFO.phoneDisplay}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#D9531E]" />
                  <span>MAIL: {COMPANY_INFO.emailPrimary}</span>
                </p>
              </div>
              <p className="mt-2 font-mono-tech text-xs text-[#A3A09A]">
                GESCHÄFTSZEITEN: {COMPANY_INFO.hoursDe}
              </p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#A3A09A]">
              <div>
                <h3 className="font-bold uppercase text-[#E8E6E1]">
                  Berufsbezeichnung & Handwerkskammer
                </h3>
                <p>
                  Meisterbetrieb im Bereich Eisen-, Schalungs- und Betonbau / Hoch- und Ingenieurbau
                  (Bundesrepublik Deutschland).
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase text-[#E8E6E1]">
                  EU-Streitschlichtung & Verbraucherstreitbeilegung
                </h3>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                  <a
                    href="https://ec.europa.eu/consumers/odr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D9531E] underline"
                  >
                    https://ec.europa.eu/consumers/odr/
                  </a>
                  . Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an
                  Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>

              <div>
                <h3 className="font-bold uppercase text-[#E8E6E1]">Haftung für Inhalte & Links</h3>
                <p>
                  Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
                  allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
                  verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeModal === 'privacy' && (
          <div className="space-y-5 text-sm leading-relaxed text-[#A3A09A]">
            <div className="flex items-center gap-4 border-b-2 border-[#3D3D3D] pb-4">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[#D9531E] bg-[#D9531E] text-[#111111]">
                <ShieldCheck className="h-6 w-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono-tech text-xs font-bold tracking-widest text-[#D9531E] uppercase">
                  [ DSGVO / GDPR KONFORM ]
                </span>
                <h2 className="text-2xl font-black uppercase text-[#E8E6E1]">
                  DATENSCHUTZERKLÄRUNG
                </h2>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold uppercase text-[#E8E6E1]">1. Verantwortlicher</h3>
              <p className="mt-1">
                Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
                <br />
                <strong className="text-[#E8E6E1]">{COMPANY_INFO.name}</strong>, {COMPANY_INFO.street},{' '}
                {COMPANY_INFO.zipCity}, vertreten durch den Geschäftsführer {COMPANY_INFO.ceo} (Tel.:{' '}
                {COMPANY_INFO.phoneDisplay}, E-Mail: {COMPANY_INFO.emailPrimary}).
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold uppercase text-[#E8E6E1]">
                2. Erhebung und Speicherung personenbezogener Daten
              </h3>
              <p className="mt-1">
                Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser
                automatisch technisch notwendige Informationen an den Server unserer Website gesendet (IP-Adresse, Datum
                und Uhrzeit der Anfrage, Browsertyp). Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO zur
                Gewährleistung eines reibungslosen Verbindungsaufbaus und der Systemsicherheit.
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold uppercase text-[#E8E6E1]">
                3. Kontaktformular, Projektanfrage & E-Mail-Kontakt
              </h3>
              <p className="mt-1">
                Wenn Sie uns per Kontaktformular, über die strukturierte Projektanfrage oder per E-Mail Anfragen
                zukommen lassen, werden Ihre Angaben inklusive der angegebenen Kontaktdaten zwecks Bearbeitung der
                Anfrage und für den Fall von Anschlussfragen verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO).
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold uppercase text-[#E8E6E1]">
                4. Kontaktaufnahme per WhatsApp
              </h3>
              <p className="mt-1">
                Wir bieten Ihnen auf unserer Website die freiwillige Möglichkeit, direkt per WhatsApp mit uns in Kontakt
                zu treten. Erst wenn Sie aktiv auf den WhatsApp-Button klicken, wird eine Verbindung zu WhatsApp Ireland
                Limited hergestellt.
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold uppercase text-[#E8E6E1]">
                5. Ihre Betroffenenrechte (DSGVO)
              </h3>
              <p className="mt-1">
                Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art.
                17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie
                Widerspruch (Art. 21 DSGVO).
              </p>
            </div>
          </div>
        )}

        {activeModal === 'cookies' && (
          <div className="space-y-5 text-sm leading-relaxed text-[#A3A09A]">
            <div className="flex items-center gap-4 border-b-2 border-[#3D3D3D] pb-4">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-[#E5A000] bg-[#E5A000] text-[#111111]">
                <Cookie className="h-6 w-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-mono-tech text-xs font-bold tracking-widest text-[#E5A000] uppercase">
                  [ SYSTEM-KONFIGURATION ]
                </span>
                <h2 className="text-2xl font-black uppercase text-[#E8E6E1]">
                  COOKIE-EINSTELLUNGEN
                </h2>
              </div>
            </div>

            <div className="border-2 border-[#525252] bg-[#1A1A1A] p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase text-[#E8E6E1]">
                  Technisch notwendige Funktionen
                </span>
                <span className="border border-[#E5A000] bg-[#E5A000]/15 px-3 py-1 font-mono-tech text-xs font-bold text-[#E5A000] uppercase">
                  AKTIV // PFLICHT
                </span>
              </div>
              <p className="mt-2 text-xs text-[#A3A09A]">
                Speichert ausschließlich Ihre gewählte Spracheinstellung (DE/EN/TR) sowie den Status dieses Hinweises
                lokal im Browser. Kein Tracking durch Dritte.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => {
                  localStorage.setItem('bektas_cookie_consent', 'accepted');
                  onClose();
                }}
                className="btn-steel-primary px-6 py-3 text-xs"
              >
                SPEICHERN & SCHLIESSEN
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
