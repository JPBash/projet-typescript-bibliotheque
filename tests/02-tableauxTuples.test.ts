/**
 * Tests pour 02-tableauxTuples.ts
 * Vérifie les tableaux typés et les tuples
 */

import {
  genresDisponibles,
  premierLivre,
  coordonneesBibliotheque,
  heuresOuverture,
} from '../02-tableauxTuples';

describe('02-tableauxTuples - Tableaux et tuples', () => {
  test('genresDisponibles doit être un tableau de strings', () => {
    expect(Array.isArray(genresDisponibles)).toBe(true);
    expect(genresDisponibles.length).toBeGreaterThan(0);
    genresDisponibles.forEach((g) => expect(typeof g).toBe('string'));
  });

  test('premierLivre doit être un tuple [string, string, number]', () => {
    expect(Array.isArray(premierLivre)).toBe(true);
    expect(premierLivre).toHaveLength(3);
    expect(typeof premierLivre[0]).toBe('string');
    expect(typeof premierLivre[1]).toBe('string');
    expect(typeof premierLivre[2]).toBe('number');
  });

  test('coordonneesBibliotheque doit être un tuple [number, number] (lat, long)', () => {
    expect(Array.isArray(coordonneesBibliotheque)).toBe(true);
    expect(coordonneesBibliotheque).toHaveLength(2);
    expect(typeof coordonneesBibliotheque[0]).toBe('number');
    expect(typeof coordonneesBibliotheque[1]).toBe('number');
  });

  test('heuresOuverture doit être un tuple [number, number] (ouverture, fermeture)', () => {
    expect(Array.isArray(heuresOuverture)).toBe(true);
    expect(heuresOuverture).toHaveLength(2);
    expect(typeof heuresOuverture[0]).toBe('number');
    expect(typeof heuresOuverture[1]).toBe('number');
    expect(heuresOuverture[0]).toBeLessThan(heuresOuverture[1]);
  });
});
