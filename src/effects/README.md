# Effetti per il sito del cartongessista (stile B)

Istruzioni per l'agente che integra gli effetti. Stile: bianco, grigio cemento, nero. Movimento sobrio, niente 3D pesante.

## File

| File | Cosa contiene |
| --- | --- |
| `effects.css` | Stili di titoli, slider prima/dopo, tasti, transizione di pagina, preloader. Colori nelle variabili `:root`. |
| `effects.js` | Modulo GSAP: `initTitles`, `initBeforeAfter`, `initButtons`, `initPageTransition`, `initPreloader`, `initAll`. |
| `RippleImage.jsx` + `RippleCanvas.jsx` | Foto con ondulazione leggera al mouse (React Three Fiber). |
| `DustParticles.jsx` | Polvere sottile in sospensione per la hero (React Three Fiber). |

## Installazione

```bash
npm i gsap                       # GSAP e tutti i plugin (SplitText, ScrollTrigger) sono gratuiti
npm i three @react-three/fiber   # solo se il sito è in React
```

Compatibilità: `@react-three/fiber` v9 per React 19, v8 per React 18. Se il sito non è in React, `RippleImage` e `DustParticles` non si possono usare così come sono: dimmelo e li riscrivo con Three.js semplice. Tutto il resto (`effects.js` e `effects.css`) funziona in qualsiasi sito.

## Ordine di integrazione

1. Importa `effects.css` globalmente.
2. Nel `<head>`, **prima** di tutto il resto, aggiungi questo script. Evita il lampo del preloader e fa partire la transizione di pagina già coperta:

```html
<script>try{var d=document.documentElement,s=sessionStorage;if(s.getItem('pt-next'))d.classList.add('pt-enter');if(s.getItem('pre-seen')||s.getItem('pt-next'))d.classList.add('pre-seen')}catch(e){}</script>
<noscript><style>.pre,.pt{display:none!important}</style></noscript>
```

3. Subito dopo l'apertura del `<body>`:

```html
<div class="pre" role="status" aria-live="polite">
  <span class="pre__label">Caricamento</span>
  <div class="pre__n">0</div>
  <div class="pre__bar"></div>
</div>
<div class="pt" aria-hidden="true"><span class="pt__label"></span></div>
```

4. A fine pagina (o nel punto di avvio dell'app): `import { initAll } from './effects.js'; initAll();`

## Markup dei singoli effetti

**1. Titolo a righe con mascherina**: aggiungi solo `data-split` al titolo.

```html
<h2 data-split>Pareti dritte, impianti sicuri</h2>
```

**7. Slider prima/dopo** (le due foto devono avere lo stesso inquadramento):

```html
<div class="ba" data-ba>
  <img src="dopo.jpg" alt="Parete dopo i lavori" />
  <div class="ba__before"><img src="prima.jpg" alt="Parete prima dei lavori" /></div>
  <span class="ba__tag ba__tag--before">Prima</span>
  <span class="ba__tag ba__tag--after">Dopo</span>
  <div class="ba__handle" role="slider" tabindex="0" aria-label="Confronto prima e dopo"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
    <span class="ba__knob" aria-hidden="true">‹›</span>
  </div>
</div>
```

**10. Tasto con testo che scorre**: classe `btn` (o `btn btn--solid` per quello pieno). Il testo duplicato lo crea `initButtons()`.

```html
<a class="btn btn--solid" href="#contatti">Richiedi preventivo</a>
```

**13. Transizione di pagina**
- Sito a pagine classiche: fa tutto `initPageTransition()` (già dentro `initAll`). Intercetta i link interni, copre la pagina col pannello, poi la scopre in quella nuova. Per un link che non deve avere la transizione: `data-no-transition`. Per cambiare il testo mostrato nel pannello: `data-label="Lavori"`.
- Sito React/Next/Vite con router: non usare l'intercettazione dei link. Importa `coverPanel` e `revealPanel`:

```js
// prima di cambiare pagina
await coverPanel('Lavori');
router.push('/lavori');
// dopo il cambio di route, quando la nuova pagina è montata
revealPanel();
```
  Il pannello `.pt` deve stare nel layout, fuori dalle pagine, così non viene smontato. Controlla anche il tasto "indietro" del browser.

**14. Preloader**: nessun markup extra, parte da solo alla prima visita della sessione (max circa 2,6 secondi), poi `initAll` avvia titoli e slider.

**17. Foto con ondulazione**: usala su 2 o 3 foto chiave (hero e una o due della galleria), non su tutte.

```jsx
import RippleImage from './RippleImage.jsx';

<RippleImage src="/foto/soggiorno.jpg" alt="Controsoffitto con LED" aspectRatio="4 / 3" amp={0.005} />
```

`amp` = forza. **0.005 è il valore scelto** (equivale a "2-3" nella demo). Intervallo consigliato 0.003-0.008: sopra 0.01 storpia l'immagine. Su telefono, con movimento ridotto o senza mouse, viene mostrata la foto normale e three.js non viene nemmeno scaricato.

**19. Polvere sottile**: dentro la sezione hero, che deve avere `position: relative`.

```jsx
import { lazy, Suspense } from 'react';
const DustParticles = lazy(() => import('./DustParticles.jsx'));

<section style={{ position: 'relative' }}>
  <Suspense fallback={null}><DustParticles /></Suspense>
  {/* contenuto della hero */}
</section>
```

Puntini grigio scuro semitrasparenti, circa 1 su 10 giallo spento. Su telefono ne usa il 40%. Si ferma fuori dallo schermo.

## Regole da rispettare

- Rispetta `prefers-reduced-motion`: i file lo gestiscono già, non rimuovere i controlli.
- Le animazioni usano solo `transform`, `opacity` e `clip-path`: non animare `width`, `height`, `top` o `left`.
- Il preloader non deve mai superare circa 2,6 secondi e compare una sola volta per sessione.
- Non usare il reveal con poligono diagonale sulle foto: il bordo viene seghettato. Se serve un reveal sulle foto, usare `clip-path: inset(...)` rettangolare.
- Non aggiungere altri effetti di comparsa oltre a quelli elencati.

## Controlli prima di consegnare

1. Ricarica la home due volte: il preloader compare solo la prima.
2. Clicca un link interno: il pannello sale, la pagina cambia, il pannello esce. Poi prova "indietro".
3. Trascina lo slider con mouse, dito (la pagina deve continuare a scorrere in verticale) e frecce della tastiera.
4. Sul telefono la foto con ondulazione deve essere una normale immagine.
5. Con "riduci movimento" attivo nel sistema non deve partire nessuna animazione.
