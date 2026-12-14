import { fetchNewStoryIds, fetchStoriesBatch } from './apiService.js';

// Selezioniamo gli elementi HTML con cui dobbiamo interagire
const newsContainer = document.getElementById('news-container');
const loadingMessage = document.getElementById('loading-message');
const loadMoreBtn = document.getElementById('load-more-btn');

// Variabili per tenere traccia dello stato dell'app
let allStoryIds = []; // Conterrà i ~500 ID scaricati all'avvio
let currentIndex = 0; // Indica da quale posizione partire per i prossimi 10
const BATCH_SIZE = 10; // Quante notizie caricare ogni volta

/**
 * Funzione che crea l'HTML per una singola notizia e lo aggiunge alla pagina
 */
function renderStories(stories) {
  stories.forEach((story) => {
    // Creiamo un elemento <article> per ogni notizia
    const article = document.createElement('article');
    article.className = 'news-card';

    // Inseriamo titolo (cliccabile) e data di pubblicazione
    article.innerHTML = `
      <h2>
        <a href="${story.url}" target="_blank" rel="noopener noreferrer">
          ${story.title}
        </a>
      </h2>
      <p class="news-date">Pubblicato il: ${story.date}</p>
    `;

    // Aggiungiamo la scheda dentro il contenitore principale nella pagina
    newsContainer.appendChild(article);
  });
}

/**
 * Funzione che gestisce il caricamento di un gruppo di 10 notizie
 */
async function loadNextBatch() {
  // Mostriamo il messaggio di caricamento e disabilitiamo il pulsante
  loadingMessage.classList.remove('hidden');
  loadMoreBtn.disabled = true;

  try {
    // Chiediamo al nostro servizio API di scaricare 10 notizie partendo da currentIndex
    const stories = await fetchStoriesBatch(allStoryIds, currentIndex, BATCH_SIZE);

    // Disegniamo le 10 notizie nella pagina
    renderStories(stories);

    // Aggiorniamo il contatore per la prossima volta (es. da 0 passa a 10, poi 20...)
    currentIndex += BATCH_SIZE;

    // Se abbiamo finito tutti i ~500 ID disponibili, nascondiamo il pulsante "Load more"
    if (currentIndex >= allStoryIds.length) {
      loadMoreBtn.classList.add('hidden');
    }
  } catch (error) {
    console.error('Errore durante il caricamento delle notizie:', error);
    alert('Si è verificato un errore nel caricamento delle notizie. Riprova.');
  } finally {
    // Nascondiamo il messaggio di caricamento e riattiviamo il pulsante
    loadingMessage.classList.add('hidden');
    loadMoreBtn.disabled = false;
  }
}

/**
 * Funzione principale che parte appena si apre l'applicazione
 */
async function init() {
  loadingMessage.classList.remove('hidden');
  loadMoreBtn.disabled = true;

  try {
    // 1. Scarichiamo la lista completa dei ~500 ID
    allStoryIds = await fetchNewStoryIds();

    // 2. Carichiamo subito le prime 10 notizie
    await loadNextBatch();
  } catch (error) {
    console.error('Errore inizializzazione:', error);
    loadingMessage.textContent = 'Impossibile caricare le notizie al momento.';
  }
}

// Colleghiamo il clic sul pulsante "Load more" alla funzione loadNextBatch
loadMoreBtn.addEventListener('click', loadNextBatch);

// Avviamo l'applicazione!
init();