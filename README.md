# Tongue Tech News

Applicazione web sviluppata per **Tongue** con l'obiettivo di democratizzare e rendere immediata la diffusione delle ultime notizie dal mondo tech tramite le API ufficiali di **Hacker News**.

## 🔗 Demo Online
👉 **[Prova l'applicazione online qui] (https://tongue-tech-news-zqgr.netlify.app/)**

---

## ✨ Funzionalità principali
- **Caricamento ottimizzato:** All'avvio recupera gli ID delle ultime notizie da Hacker News e carica esclusivamente le prime **10 news** per garantire velocità e fluidità.
- **Paginazione progressiva ("Load more"):** Ad ogni clic sul pulsante *Load more*, l'app recupera e mostra le successive 10 notizie.
- **Dettagli completi:** Per ogni notizia vengono mostrati titolo cliccabile, link all'articolo (con fallback automatico alla discussione su Hacker News se assente) e data/ora di pubblicazione formattata in italiano.

---

## 🏗️ Architettura e Scelte Tecniche
- **Linguaggio:** JavaScript ES6+ nativo con moduli ECMAScript (`type="module"`).
- **Tooling:** **Vite** come bundler e server di sviluppo.
- **Librerie:** **Axios** per la gestione delle chiamate HTTP asincrone.
- **Design Pattern (Service / Repository Pattern):** La logica di comunicazione con le API esterne e la formattazione dei dati sono isolate nel modulo `JS/apiService.js`, separando completamente il recupero dei dati dalla gestione dell'interfaccia utente (`JS/main.js`).
- **Testing:** Suite di unit test scritta con **Vitest** (`tests/apiService.test.js`) con mocking delle chiamate HTTP per verificare la paginazione, il parsing dei dati e la formattazione delle date.

---

## 📂 Struttura del Progetto
```text
├── index.html          # Struttura semantica della pagina
├── CSS/
│   └── style.css       # Fogli di stile e layout responsive
├── JS/
│   ├── apiService.js   # Service Pattern per le chiamate API Hacker News
│   └── main.js         # Logica UI e gestione dello stato/DOM
├── IMG/                # Cartella dedicata agli asset grafici
├── tests/
│   └── apiService.test.js # Test automatici con Vitest
└── package.json        # Dipendenze e script NPM
