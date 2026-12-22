# Portfolio — Mario Vignieri

Sito personale in **Next.js 16** (App Router), bilingue `/it` e `/en`. La root `/` reindirizza in base alla lingua del browser.

## Avvio

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Dove si modificano i contenuti

| Cosa | File |
|---|---|
| Nome, email, LinkedIn, foto, URL del sito | `src/content/profile.ts` |
| Testi delle sezioni, esperienze, competenze, brand | `src/content/site.ts` |
| Progetti (titolo, descrizione, stack, categorie, in evidenza) | `src/content/projects.ts` |
| Stili e colori (variabili in cima al file) | `src/app/globals.css` |
| CV scaricabile | `public/cv/Mario_Vignieri_CV_IT.pdf` |

Ogni testo è un oggetto `{ it, en }`: per tradurre basta modificare entrambe le chiavi.

### Aggiungere la foto
1. Copia la foto in `public/photo.jpg` (verticale, almeno 800×1000).
2. In `src/content/profile.ts` imposta `photo: "/photo.jpg"`.

La foto viene mostrata in bianco e nero e torna a colori al passaggio del mouse.

## Effetti
- **GlyphField** (`src/components/GlyphField.tsx`): sfondo canvas del titolo; i caratteri di codice diventano retino grafico vicino al cursore.
- **Design ⇄ Code**: l'interruttore nel menu mostra la pagina come un progetto tecnico. Le etichette vengono dagli attributi `data-component`.
- **Terminale** interattivo nella sezione "Chi sono" (`help`, `skills`, `contact`, `sudo hire mario`…).
- Copertine dei progetti generate dal codice (`ProjectArt.tsx`), luce che segue il mouse sulle schede, comparsa allo scroll.

Tutte le animazioni rispettano `prefers-reduced-motion`.

## Indirizzo pubblico di test (Cloudflare Tunnel)
Richiede `cloudflared` installato (`winget install Cloudflare.cloudflared`), non serve un account.
```
npm run tunnel
```
Lo script apre un Quick Tunnel, fa la build con l'indirizzo ottenuto (così link e
anteprime social sono corretti), avvia il server sulla porta **3210** e stampa
l'indirizzo pubblico, tipo `https://parole-a-caso.trycloudflare.com`.

- L'indirizzo **cambia a ogni avvio** e funziona solo finché il PC è acceso e lo
  script è aperto. **Ctrl+C** chiude tunnel e server.
- Il sito resta **fuori dai motori di ricerca** (`noindex`).
- `npm run tunnel -- --no-build` riusa l'ultima build (più veloce, ma le anteprime
  social puntano all'indirizzo precedente). `PORT=4000 npm run tunnel` cambia porta.
- Per un indirizzo fisso serve un tunnel con nome su un dominio gestito da
  Cloudflare (`cloudflared tunnel login` → `create` → `route dns`), con
  `NEXT_PUBLIC_SITE_URL` impostata su quel dominio.

## Pubblicazione su Vercel

### Indirizzo di test (senza dominio)
```
npx vercel login      # una volta sola
npx vercel            # deploy di anteprima → https://portfolio-xxxx.vercel.app
npx vercel --prod     # indirizzo stabile → https://<progetto>.vercel.app
```
Finché `NEXT_PUBLIC_SITE_URL` non è impostata, il sito usa da solo l'indirizzo
`*.vercel.app` per anteprime social e link, e resta **fuori dai motori di ricerca**
(`noindex` + `robots.txt` che blocca tutto).

### Dominio definitivo
1. Collega il dominio al progetto su vercel.com (Settings → Domains), oppure importa il repository da GitHub.
2. Imposta la variabile `NEXT_PUBLIC_SITE_URL` con il dominio definitivo (es. `https://mariovignieri.dev`) e rifai il deploy: da quel momento il sito viene indicizzato e la sitemap è attiva.
3. Collega il dominio dalle impostazioni del progetto.
