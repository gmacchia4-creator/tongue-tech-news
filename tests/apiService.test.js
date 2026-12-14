import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import {
  formatUnixDate,
  fetchNewStoryIds,
  fetchStoryDetails,
  fetchStoriesBatch,
} from '../JS/apiService.js';

// Diciamo a Vitest di "simulare" Axios.
vi.mock('axios');

describe('Test del servizio API di Hacker News', () => {
  // TEST 1: Verifica la conversione della data
  it('formatUnixDate converte correttamente un timestamp Unix in data leggibile', () => {
    // 1700000000 corrisponde al 14 novembre 2023
    const result = formatUnixDate(1700000000);
    expect(result).toContain('14/11/2023');
  });

  it('formatUnixDate gestisce il caso in cui la data manca', () => {
    const result = formatUnixDate(null);
    expect(result).toBe('Data non disponibile');
  });

  // TEST 2: Verifica il recupero della lista ID
  it('fetchNewStoryIds restituisce la lista degli ID delle notizie', async () => {
    const fakeIds = [101, 102, 103];
    axios.get.mockResolvedValueOnce({ data: fakeIds });

    const result = await fetchNewStoryIds();
    expect(result).toEqual([101, 102, 103]);
  });

  // TEST 3: Verifica il recupero e la pulizia dei dettagli di una singola notizia
  it('fetchStoryDetails formatta correttamente titolo, link e data', async () => {
    const fakeStoryFromApi = {
      id: 999,
      title: 'Nuova scoperta nel mondo Tech',
      url: 'https://esempio.it/tech',
      time: 1700000000,
    };
    axios.get.mockResolvedValueOnce({ data: fakeStoryFromApi });

    const story = await fetchStoryDetails(999);

    expect(story.id).toBe(999);
    expect(story.title).toBe('Nuova scoperta nel mondo Tech');
    expect(story.url).toBe('https://esempio.it/tech');
    expect(story.date).toContain('14/11/2023');
  });

  // TEST 4: Verifica il fallback del link quando manca l'URL esterno
  it('fetchStoryDetails crea un link a Hacker News se manca url esterno', async () => {
    const fakeAskHnStory = {
      id: 888,
      title: 'Ask HN: Qual è il vostro editor preferito?',
      time: 1700000000,
      // Nota: qui manca il campo "url"
    };
    axios.get.mockResolvedValueOnce({ data: fakeAskHnStory });

    const story = await fetchStoryDetails(888);

    expect(story.url).toBe('https://news.ycombinator.com/item?id=888');
  });

  // TEST 5: Verifica la paginazione (caricamento a gruppi di 10 / N elementi)
  it('fetchStoriesBatch carica solo la fetta di notizie richiesta', async () => {
    const allIds = [1, 2, 3, 4, 5];

    // Simuliamo le risposte per gli ID 3 e 4 (partendo dall'indice 2, prendendone 2)
    axios.get
      .mockResolvedValueOnce({ data: { id: 3, title: 'Notizia 3', time: 1700000000 } })
      .mockResolvedValueOnce({ data: { id: 4, title: 'Notizia 4', time: 1700000000 } });

    const batch = await fetchStoriesBatch(allIds, 2, 2);

    expect(batch).toHaveLength(2);
    expect(batch[0].title).toBe('Notizia 3');
    expect(batch[1].title).toBe('Notizia 4');
  });
});