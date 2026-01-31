/**
 * Tests pour 06-unionsTypes.ts
 * Vérifie les types union
 */

import {
  ResultatRecherche,
  afficherResultat,
  parseIdentifiant,
  typeSupport,
} from '../06-unionsTypes';

describe('06-unionsTypes - Types union', () => {
  test('afficherResultat affiche correctement un Livre', () => {
    const result: ResultatRecherche = {
      id: 1,
      titre: 'Le Petit Prince',
      auteur: 'Saint-Exupéry',
      anneePublication: 1943,
      genre: 'Conte',
    };
    const output = afficherResultat(result);
    expect(output).toContain('Livre');
    expect(output).toContain('Le Petit Prince');
  });

  test('afficherResultat affiche correctement un message "Aucun résultat"', () => {
    const result: ResultatRecherche = 'Aucun résultat';
    const output = afficherResultat(result);
    expect(output).toContain('Aucun résultat');
  });

  test('parseIdentifiant retourne number pour une chaîne numérique', () => {
    expect(parseIdentifiant('123')).toBe(123);
  });

  test('parseIdentifiant retourne null pour une chaîne non numérique', () => {
    expect(parseIdentifiant('abc')).toBe(null);
  });

  test('typeSupport retourne le bon type pour chaque extension', () => {
    expect(typeSupport('pdf')).toBe('PDF');
    expect(typeSupport('epub')).toBe('EPUB');
    expect(typeSupport('mp3')).toBe('AUDIO');
    expect(typeSupport('inconnu')).toBe('INCONNU');
  });
});
