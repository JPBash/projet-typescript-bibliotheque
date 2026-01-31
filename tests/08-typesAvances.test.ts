/**
 * Tests pour 08-typesAvances.ts
 * Vérifie unknown, never et types avancés
 */

import {
  validerDonneesLivre,
  assertNever,
  fusionnerMetadata,
} from '../08-typesAvances';

describe('08-typesAvances - Types unknown et never', () => {
  test('validerDonneesLivre valide des données correctes', () => {
    const donnees = {
      id: 1,
      titre: 'Test',
      auteur: 'Auteur',
      anneePublication: 2020,
      genre: 'Roman',
    };
    const result = validerDonneesLivre(donnees);
    expect(result.valid).toBe(true);
    if (result.valid) expect(result.data).toEqual(donnees);
  });

  test('validerDonneesLivre rejette des données invalides', () => {
    const donnees = { id: 1, titre: '' };
    const result = validerDonneesLivre(donnees);
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toBeDefined();
  });

  test('assertNever lance une erreur si appelé (pour exhaustivité)', () => {
    expect(() => assertNever('inconnu' as never)).toThrow();
  });

  test('fusionnerMetadata fusionne deux objets metadata', () => {
    const meta1 = { isbn: '123', editeur: 'Gallimard' };
    const meta2 = { nbPages: 150, langue: 'fr' };
    const fusion = fusionnerMetadata(meta1, meta2);
    expect(fusion).toMatchObject({
      isbn: '123',
      editeur: 'Gallimard',
      nbPages: 150,
      langue: 'fr',
    });
  });
});
