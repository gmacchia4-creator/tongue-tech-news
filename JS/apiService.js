import axios from 'axios';

// L'indirizzo base delle API di Hacker News
const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

/**
 * Funzione 1: Recupera la lista completa degli ID delle ultime notizie (circa 500 numeri)
 */
export async function fetchNewStoryIds() {
  const response = await axios.get(`${BASE_URL}/newstories.json`);
  return response.data;
}

/**
 * Funzione 2: Dato un singolo ID, scarica i dettagli della notizia e li formatta
 */
export async function fetchStoryDetails(id) {
  const response = await axios.get(`${BASE_URL}/item/${id}.json`);
  const item = response.data;

  // Restituiamo un oggetto pulito solo con i 3 dati che ci servono davvero
  return {
    id: item.id,
    title: item.title || 'Titolo non disponibile',
    // Alcune notizie su Hacker News sono discussioni interne e non hanno un link esterno (url):
    // in quel caso creiamo noi il link alla discussione su Hacker News
    url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
    date: formatUnixDate(item.time),
  };
}

/**
 * Funzione 3 (di utilità): Converte il tempo di Hacker News in una data leggibile in italiano
 * Hacker News usa il "Unix Timestamp" in secondi (es. 1700000000),
 * mentre JavaScript ragiona in millisecondi (quindi moltiplichiamo per 1000).
 */
export function formatUnixDate(unixSeconds) {
  if (!unixSeconds) return 'Data non disponibile';

  const date = new Date(unixSeconds * 1000);
  return date.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Funzione 4: Dato l'elenco completo degli ID, un punto di partenza e quanti ne vogliamo,
 * scarica contemporaneamente il gruppo di notizie richiesto (es. 10 alla volta).
 */
export async function fetchStoriesBatch(allIds, startIndex, count = 10) {
  // Tagliamo la fetta di ID che ci interessa (es. da 0 a 10, poi da 10 a 20)
  const sliceOfIds = allIds.slice(startIndex, startIndex + count);

  // Prepariamo una lista di 10 richieste da far partire insieme
  const requests = sliceOfIds.map((id) => fetchStoryDetails(id));

  // Promise.all aspetta che tutte e 10 le notizie siano state scaricate prima di proseguire
  const stories = await Promise.all(requests);
  return stories;
}