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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-200 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Schließen"
          className="sticky top-0 float-right flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800/90 text-zinc-300 transition hover:border-[#E87700] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {activeModal === 'imprint' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E87700]/15 text-[#E87700]">
                <Scale className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#E87700] uppercase">
                  Rechtliche Angaben gemäß § 5 DDG (ehem. TMG)
                </span>
                <h2 className="text-2xl font-bold text-white">Impressum</h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#E87700]">
                  <Building2 className="h-4 w-4" />
                  <span>Diensteanbieter / Unternehmen</span>
                </div>
                <p className="font-bold text-white">{COMPANY_INFO.name}</p>
                <p className="text-sm text-zinc-300">{COMPANY_INFO.street}</p>
                <p className="text-sm text-zinc-300">{COMPANY_INFO.zipCity}</p>
                <p className="text-sm text-zinc-300">{COMPANY_INFO.country}</p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#E87700]">
                  <FileCheck2 className="h-4 w-4" />
                  <span>Vertretung & Handelsregister</span>
                </div>
                <p className="text-sm text-zinc-300">
                  <strong className="text-white">Vertreten durch den Geschäftsführer:</strong>
                  <br />
                  {COMPANY_INFO.ceo}
                </p>
                <p className="mt-2 text-sm text-zinc-300">
                  <strong className="text-white">Registergericht:</strong> {COMPANY_INFO.registerCourt}
                  <br />
                  <strong className="text-white">Registernummer:</strong> {COMPANY_INFO.registerNumber}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4">
              <h3 className="mb-2 font-semibold text-white">Kontakt</h3>
              <div className="grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#E87700]" />
                  <span>Telefon: {COMPANY_INFO.phoneDisplay}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#E87700]" />
                  <span>E-Mail: {COMPANY_INFO.emailPrimary}</span>
                </p>
              </div>
              <p className="mt-2 text-xs text-zinc-400">
                Geschäftszeiten: {COMPANY_INFO.hoursDe}
              </p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <div>
                <h3 className="font-semibold text-white">Berufsbezeichnung & Handwerkskammer</h3>
                <p>
                  Meisterbetrieb im Bereich Eisen-, Schalungs- und Betonbau / Hoch- und Ingenieurbau
                  (Bundesrepublik Deutschland).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">EU-Streitschlichtung & Verbraucherstreitbeilegung</h3>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                  <a
                    href="https://ec.europa.eu/consumers/odr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E87700] underline"
                  >
                    https://ec.europa.eu/consumers/odr/
                  </a>
                  . Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an
                  Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-white">Haftung für Inhalte & Links</h3>
                <p>
                  Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
                  allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
                  verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen. Urheberrechtshinweis:
                  Die durch die Seitenbetreiber erstellten Inhalte, Projektfotos und Werke auf diesen Seiten unterliegen
                  dem deutschen Urheberrecht.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeModal === 'privacy' && (
          <div className="space-y-5 text-sm leading-relaxed text-zinc-300">
            <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E87700]/15 text-[#E87700]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#E87700] uppercase">
                  DSGVO / GDPR Konform
                </span>
                <h2 className="text-2xl font-bold text-white">Datenschutzerklärung</h2>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">1. Verantwortlicher</h3>
              <p className="mt-1">
                Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
                <br />
                <strong className="text-white">{COMPANY_INFO.name}</strong>, {COMPANY_INFO.street},{' '}
                {COMPANY_INFO.zipCity}, vertreten durch den Geschäftsführer {COMPANY_INFO.ceo} (Tel.:{' '}
                {COMPANY_INFO.phoneDisplay}, E-Mail: {COMPANY_INFO.emailPrimary}).
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">
                2. Erhebung und Speicherung personenbezogener Daten beim Besuch der Website
              </h3>
              <p className="mt-1">
                Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser
                automatisch technisch notwendige Informationen an den Server unserer Website gesendet (IP-Adresse, Datum
                und Uhrzeit der Anfrage, Browsertyp). Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO zur
                Gewährleistung eines reibungslosen Verbindungsaufbaus und der Systemsicherheit.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">
                3. Kontaktformular, Projektanfrage & E-Mail-Kontakt
              </h3>
              <p className="mt-1">
                Wenn Sie uns per Kontaktformular, über die strukturierte Projektanfrage oder per E-Mail Anfragen
                zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen
                Kontaktdaten (Name, Firma, E-Mail-Adresse, Telefonnummer, Projektdetails) zwecks Bearbeitung der Anfrage
                und für den Fall von Anschlussfragen bei uns verarbeitet (Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
                zur Durchführung vorvertraglicher Maßnahmen bzw. Art. 6 Abs. 1 lit. a DSGVO auf Grundlage Ihrer
                Einwilligung). Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">4. Kontaktaufnahme per WhatsApp</h3>
              <p className="mt-1">
                Wir bieten Ihnen auf unserer Website die freiwillige Möglichkeit, direkt per WhatsApp mit uns in Kontakt
                zu treten. Erst wenn Sie aktiv auf den WhatsApp-Button klicken, wird eine Verbindung zu WhatsApp Ireland
                Limited hergestellt und Ihre Telefonnummer bzw. der von Ihnen bestätigte Nachrichtentext übermittelt.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">5. Ihre Betroffenenrechte (DSGVO)</h3>
              <p className="mt-1">
                Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen
                Daten (Art. 15 DSGVO), deren Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der
                Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die
                Verarbeitung (Art. 21 DSGVO). Zudem können Sie eine erteilte Einwilligung jederzeit mit Wirkung für die
                Zukunft per E-Mail an <span className="text-[#E87700]">{COMPANY_INFO.emailPrimary}</span> widerrufen.
              </p>
            </div>
          </div>
        )}

        {activeModal === 'cookies' && (
          <div className="space-y-5 text-sm leading-relaxed text-zinc-300">
            <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E87700]/15 text-[#E87700]">
                <Cookie className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#E87700] uppercase">
                  Privatsphäre-Präferenzen
                </span>
                <h2 className="text-2xl font-bold text-white">Cookie-Einstellungen</h2>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Technisch notwendige Funktionen (Aktiv)</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-400">
                  Immer aktiv
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-300">
                Speichert lediglich Ihre gewählte Spracheinstellung (DE/EN/TR) sowie den Status dieses Cookie-Hinweises
                lokal in Ihrem Browser. Es findet kein Werbe-Tracking oder Verkauf von Nutzerdaten an Dritte statt.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  localStorage.setItem('bektas_cookie_consent', 'accepted');
                  onClose();
                }}
                className="rounded-xl bg-[#E87700] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff8c1a]"
              >
                Einstellungen speichern & schließen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
