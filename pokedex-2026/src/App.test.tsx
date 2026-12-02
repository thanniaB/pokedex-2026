import { render, screen, fireEvent } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

const eeveeResponse = {
  name: 'eevee',
  types: [{ type: { name: 'normal' } }],
  stats: [
    { stat: { name: 'hp' }, base_stat: 55 },
    { stat: { name: 'attack' }, base_stat: 55 },
    { stat: { name: 'defense' }, base_stat: 50 },
    { stat: { name: 'special-attack' }, base_stat: 45 },
    { stat: { name: 'special-defense' }, base_stat: 65 },
    { stat: { name: 'speed' }, base_stat: 56 },
  ],
  sprites: { front_default: null },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

const typeSearch = (text: string) => {
  fireEvent.change(screen.getByLabelText(/nombre del pokemon/i), { target: { value: text } });
};

test('shows the pokemon after typing its name, lowercased and trimmed', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => eeveeResponse });
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);

  typeSearch('  Eevee ');

  expect(await screen.findByRole('heading', { name: 'eevee' })).toBeInTheDocument();
  expect(screen.getByText('56')).toBeInTheDocument();
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock.mock.calls[0][0]).toBe('https://pokeapi.co/api/v2/pokemon/eevee');
});

test('shows a not found message for an unknown name', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
  render(<App />);

  typeSearch('notapokemon');

  expect(await screen.findByText('No encontré ese pokemon.')).toBeInTheDocument();
});

test('only fetches the last search when typing quickly', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => eeveeResponse });
  vi.stubGlobal('fetch', fetchMock);
  render(<App />);

  typeSearch('ee');
  typeSearch('eev');
  typeSearch('eevee');

  await screen.findByRole('heading', { name: 'eevee' });
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
