/**
 * Tests pour 01-variables.ts
 * Vérifie les types primitifs : number, string, boolean
 */

import {
  nombreLivres,
  nomBibliotheque,
  estOuverte,
  anneeCreation,
  surfaceMetresCarres,
} from '../01-variables';

describe('01-variables - Types primitifs', () => {
  test('nombreLivres doit être un number', () => {
    expect(typeof nombreLivres).toBe('number');
    expect(nombreLivres).toBeGreaterThanOrEqual(0);
  });

  test('nomBibliotheque doit être un string', () => {
    expect(typeof nomBibliotheque).toBe('string');
    expect(nomBibliotheque.length).toBeGreaterThan(0);
  });

  test('estOuverte doit être un boolean', () => {
    expect(typeof estOuverte).toBe('boolean');
  });

  test('anneeCreation doit être un number (année valide)', () => {
    expect(typeof anneeCreation).toBe('number');
    expect(anneeCreation).toBeGreaterThanOrEqual(1900);
    expect(anneeCreation).toBeLessThanOrEqual(2100);
  });

  test('surfaceMetresCarres doit être un number positif', () => {
    expect(typeof surfaceMetresCarres).toBe('number');
    expect(surfaceMetresCarres).toBeGreaterThan(0);
  });
});
