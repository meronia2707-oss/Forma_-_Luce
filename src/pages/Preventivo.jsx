import React, { useRef, useState } from "react";
import Link from "../components/Link";

const ACCESS_KEY = "INSERISCI_LA_TUA_ACCESS_KEY"; // da web3forms.com
// Verifica se la chiave reale è stata configurata
const isKeyConfigured = ACCESS_KEY && !ACCESS_KEY.startsWith("INSERISCI");

const campo =
  "mt-1.5 w-full border border-[#d9d7d2] bg-[#fdfdfb] p-3 sm:p-3.5 text-[#141414] text-base sm:text-sm font-sans outline-none focus:border-[#141414] rounded-[2px] transition-colors";

export default function Preventivo() {
  const [passo, setPasso] = useState(0);
  const [stato, setStato] = useState("idle"); // idle | invio | ok | errore | configurazione_mancante
  const passi = useRef([]);
  const modulo = useRef(null);
  const [tipo, setTipo] = useState("");

  // Controlla solo i campi del passo visibile
  const valido = () =>
    [...passi.current[passo].querySelectorAll("input, select, textarea")].every(
      (el) => el.reportValidity()
    );

  async function avanti() {
    if (stato === "invio" || !valido()) return;
    if (passo < 2) return setPasso(passo + 1);

    // Se la chiave non è ancora stata inserita, segnalalo chiaramente senza mostrare un falso "inviato"
    if (!isKeyConfigured) {
      if (import.meta.env.PROD) {
        // In produzione blocca ed evidenzia che il modulo è in attesa di chiave
        setStato("configurazione_mancante");
        return;
      } else {
        // In sviluppo mostra il banner informativo di collaudo
        setStato("ok");
        return;
      }
    }

    const data = new FormData(modulo.current);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "Nuova richiesta di preventivo - Forma & Luce");
    data.append("pagina", window.location.href);

    setStato("invio");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const out = await res.json();
      setStato(out.success ? "ok" : "errore");
    } catch {
      setStato("errore");
    }
  }

  const scelta = (etichetta, nome, opzioni) => (
    <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
      {etichetta.endsWith("*") ? etichetta : `${etichetta} *`}
      <select className={campo} name={nome} defaultValue="" required>
        <option value="" disabled>
          Scegli
        </option>
        {opzioni.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );

  const box = (i) => (passo === i ? "space-y-5" : "hidden");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12 pb-28 relative z-10">
      {/* Intestazione Editoriale */}
      <header className="border-b border-[#d9d7d2] pb-10">
        <p className="text-xs text-[#141414]/60 font-normal tracking-wide mb-2">
          Computo preliminare &bull; Sopralluogo tecnico
        </p>
        <h1 data-split className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414]">
          Richiedi preventivo.
        </h1>
        <p className="text-sm sm:text-base text-[#141414]/75 mt-3.5 max-w-2xl leading-relaxed font-sans">
          Compila i 3 passaggi guidati per descrivere il tuo progetto. Risposta diretta entro poche ore per fissare un sopralluogo tecnico senza impegno.
        </p>
      </header>

      {/* Stato: Inviato con successo o Collaudo */}
      {stato === "ok" && (
        <div role="status" className="border border-[#141414] p-8 sm:p-12 bg-[#f4f3f0] interactive-card text-center space-y-4">
          <h2 className="font-serif italic text-2xl sm:text-4xl text-[#141414]">
            Richiesta inviata con successo.
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/80 max-w-lg mx-auto leading-relaxed font-sans">
            Grazie! Abbiamo ricevuto i dettagli del tuo immobile. Ti ricontatteremo direttamente al recapito indicato entro poche ore per concordare il sopralluogo tecnico gratuito.
          </p>
          {!isKeyConfigured && (
            <div className="pt-4 mt-4 border-t border-[#d9d7d2] text-[11px] font-mono text-[#141414]/60 space-y-1">
              <p className="font-semibold text-[#141414]">Modalità prova (collaudo interfaccia locale):</p>
              <p>Tutti i campi e le logiche condizionali hanno superato la validazione. Per l'invio reale delle email, inserisci la tua <code>ACCESS_KEY</code> in <code>src/pages/Preventivo.jsx</code>.</p>
            </div>
          )}
          <div className="pt-6">
            <Link to="/" label="Home" className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3">
              Torna alla Home
            </Link>
          </div>
        </div>
      )}

      {/* Stato: Configurazione mancante in produzione (nessun falso invio) */}
      {stato === "configurazione_mancante" && (
        <div role="alert" className="border border-amber-800/40 p-8 bg-[#fdfdfb] text-center space-y-3">
          <h2 className="font-serif text-xl font-medium text-[#141414]">Configurazione in corso</h2>
          <p className="text-xs text-[#141414]/80 font-sans max-w-md mx-auto">
            Il modulo preventivo è pronto ma è in attesa della chiave di attivazione Web3Forms. Puoi contattarci direttamente via telefono o WhatsApp al <a href="tel:3452201831" className="underline font-semibold">345 220 1831</a>.
          </p>
          <button
            type="button"
            onClick={() => setStato("idle")}
            className="text-xs underline text-[#141414] pt-2"
          >
            Torna al modulo per modificare i dati
          </button>
        </div>
      )}

      {/* Modulo Multistep */}
      {stato !== "ok" && stato !== "configurazione_mancante" && (
        <div className="border border-[#d9d7d2] p-4 sm:p-10 bg-[#f4f3f0] interactive-card">
          {/* Indicatore dei 3 passaggi (ottimizzato responsive per evitare a capo su mobile) */}
          <div className="flex items-center justify-between pb-5 mb-8 border-b border-[#d9d7d2]/70 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#141414]/60 gap-1">
            <span className={passo === 0 ? "font-bold text-[#141414]" : ""}>1. Recapiti</span>
            <span className="text-[#d9d7d2]">&rarr;</span>
            <span className={passo === 1 ? "font-bold text-[#141414]" : ""}>2. Immobile</span>
            <span className="text-[#d9d7d2]">&rarr;</span>
            <span className={passo === 2 ? "font-bold text-[#141414]" : ""}>3. Dettagli</span>
          </div>

          <form
            ref={modulo}
            onSubmit={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.target.tagName === "INPUT") {
                e.preventDefault();
                avanti();
              }
            }}
            className="space-y-6"
          >
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

            {/* PASSO 1: Dati Anagrafici e Contatto */}
            <div ref={(el) => (passi.current[0] = el)} className={box(0)}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Nome e cognome *
                <input
                  className={campo}
                  name="name"
                  placeholder="Mario Rossi"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Indirizzo Email *
                <input
                  className={campo}
                  type="email"
                  name="email"
                  placeholder="mario.rossi@esempio.it"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Recapito Telefonico *
                <input
                  className={campo}
                  type="tel"
                  name="telefono"
                  placeholder="+39 345 000 0000"
                  autoComplete="tel"
                  pattern="\+?[0-9 ]{8,16}"
                  title="Inserisci un numero di telefono valido (da 8 a 16 cifre)"
                  required
                />
              </label>

              <p className="text-xs text-[#141414]/60 font-sans pt-2">
                I tuoi dati vengono utilizzati esclusivamente per ricontattarti in merito al preventivo.{" "}
                <Link to="/privacy" label="Privacy" className="underline hover:text-[#141414]">
                  Informativa sulla privacy
                </Link>
              </p>
            </div>

            {/* PASSO 2: Tipologia di Lavoro e Immobile */}
            <div ref={(el) => (passi.current[1] = el)} className={box(1)}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Di che lavoro hai bisogno? *
                <select
                  className={campo}
                  name="tipo_lavoro"
                  required
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                >
                  <option value="" disabled>
                    Scegli
                  </option>
                  <option value="Cartongesso">Cartongesso</option>
                  <option value="Impianto elettrico">Impianto elettrico</option>
                  <option value="Entrambi">Entrambi</option>
                </select>
              </label>

              {scelta("Tipo di immobile", "immobile", [
                "Appartamento",
                "Casa indipendente",
                "Negozio o ufficio",
                "Altro",
              ])}

              {scelta("Com'è adesso l'immobile?", "stato_immobile", [
                "Abitato",
                "Vuoto",
                "In ristrutturazione",
              ])}

              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Comune dell'immobile *
                <input
                  className={campo}
                  name="comune"
                  placeholder="es. Monza, Lesmo, Vimercate, Milano..."
                  required
                />
              </label>
            </div>

            {/* PASSO 3: Domande Specifiche Pertinenti, Tempistiche e Descrizione */}
            <div ref={(el) => (passi.current[2] = el)} className={box(2)}>
              {/* Domande specifiche per Cartongesso o Entrambi */}
              {(tipo === "Cartongesso" || tipo === "Entrambi") && (
                <div className="p-4 bg-[#fdfdfb] border border-[#d9d7d2]/70 space-y-4 rounded-[2px]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">
                    Sezione Cartongesso
                  </span>
                  {scelta("Cartongesso: cosa vuoi realizzare?", "cartongesso_opera", [
                    "Parete",
                    "Controsoffitto",
                    "Veletta",
                    "Libreria o arredo",
                    "Più cose",
                    "Non so",
                  ])}

                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                    Misure indicative (anche a occhio)
                    <input
                      className={campo}
                      name="cartongesso_misure"
                      placeholder="es. parete circa 4 m, altezza 2,70 m"
                    />
                  </label>

                  {scelta("Serve qualcosa in particolare?", "cartongesso_extra", [
                    "No",
                    "Isolamento",
                    "Zona umida (bagno, cucina)",
                    "Porta",
                    "Luci LED",
                    "Più cose",
                    "Non so",
                  ])}
                </div>
              )}

              {/* Domande specifiche per Impianto Elettrico o Entrambi */}
              {(tipo === "Impianto elettrico" || tipo === "Entrambi") && (
                <div className="p-4 bg-[#fdfdfb] border border-[#d9d7d2]/70 space-y-4 rounded-[2px]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#141414]/50 block">
                    Sezione Impianto Elettrico
                  </span>
                  {scelta("Impianto elettrico: che tipo di intervento?", "elettrico_intervento", [
                    "Impianto nuovo",
                    "Rifacimento",
                    "Modifica o aggiunta",
                    "Guasto",
                    "Non so",
                  ])}

                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                    Metri quadri indicativi dell'immobile
                    <input
                      className={campo}
                      type="number"
                      min="1"
                      name="elettrico_mq"
                      placeholder="es. 85"
                    />
                  </label>

                  {scelta("Ti serve la dichiarazione di conformità?", "elettrico_certificazione", [
                    "Non so",
                    "Sì",
                    "No",
                  ])}
                </div>
              )}

              {scelta("Quando vorresti iniziare?", "tempistiche", [
                "Entro 2 settimane",
                "Entro un mese",
                "Tra 1 e 3 mesi",
                "Più avanti, sto solo valutando",
              ])}

              <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] font-sans">
                Descrivi il lavoro e quando saresti disponibile per un sopralluogo *
                <textarea
                  className={campo}
                  name="message"
                  rows={4}
                  placeholder="Descrivi brevemente lo stato dei locali, gli orari in cui sei reperibile per un sopralluogo sul posto o qualsiasi dettaglio utile..."
                  required
                />
              </label>

              {/* Casella di consenso privacy obbligatoria ai sensi del GDPR */}
              <div className="pt-2 p-3.5 bg-[#fdfdfb] border border-[#d9d7d2] rounded-[2px]">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#141414]/85 leading-relaxed font-sans">
                  <input
                    type="checkbox"
                    name="privacy_consent"
                    required
                    className="mt-0.5 h-4 w-4 rounded border-[#d9d7d2] text-[#141414] focus:ring-[#141414] cursor-pointer"
                  />
                  <span>
                    Dichiaro di aver letto l'<Link to="/privacy" label="Privacy" className="underline font-semibold text-[#141414] hover:text-[#141414]/80">Informativa sulla Privacy</Link> e acconsento al trattamento dei miei dati personali per la formulazione del preventivo e il ricontatto per il sopralluogo ai sensi del Regolamento UE 2016/679 (GDPR). *
                  </span>
                </label>
              </div>
            </div>

            {/* Messaggio di Errore chiaro (senza perdere i dati inseriti) */}
            {stato === "errore" && (
              <div role="alert" className="p-4 border border-red-300 bg-red-50/70 text-xs text-red-800 rounded-[2px]">
                Invio non riuscito. I tuoi dati sono rimasti memorizzati nel modulo: controlla la connessione e riprova.
              </div>
            )}

            {/* Navigazione tra i passi */}
            <div className="mt-8 pt-4 border-t border-[#d9d7d2]/70 flex items-center justify-between">
              {passo > 0 ? (
                <button
                  type="button"
                  onClick={() => setPasso(passo - 1)}
                  className="text-xs uppercase tracking-wider font-semibold text-[#141414] hover:underline cursor-pointer"
                >
                  &larr; Indietro
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={avanti}
                disabled={stato === "invio"}
                className="btn btn--solid uppercase tracking-wider text-xs px-8 py-3.5 disabled:opacity-50 cursor-pointer"
              >
                {passo < 2
                  ? "Continua"
                  : stato === "invio"
                  ? "Invio in corso..."
                  : "Invia richiesta"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
