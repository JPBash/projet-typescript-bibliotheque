/**
 * Tests pour 04-interfaceLivre.ts
 * Vérifie l'interface Livre et les fonctions associées
 */

import {
  Livre,
  creerLivre,
  estLivreValide,
  formaterTitreLivre,
} from '../04-interfaceLivre';

describe('04-interfaceLivre - Interface Livre', () => {
  test('Livre doit être une interface avec id, titre, auteur, anneePublication, genre', () => {
    const livre: Livre = {
      id: 1,
      titre: 'Test',
      auteur: 'Auteur Test',
      anneePublication: 2020,
      genre: 'Roman',
    };
    expect(livre.id).toBe(1);
    expect(livre.titre).toBe('Test');
    expect(livre.auteur).toBe('Auteur Test');
    expect(livre.anneePublication).toBe(2020);
    expect(livre.genre).toBe('Roman');
  });

  test('creerLivre crée un objet Livre valide', () => {
    const livre = creerLivre(1, 'Le Petit Prince', 'Saint-Exupéry', 1943, 'Conte');
    expect(livre).toMatchObject({
      id: 1,
      titre: 'Le Petit Prince',
      auteur: 'Saint-Exupéry',
      anneePublication: 1943,
      genre: 'Conte',
    });
  });

  test('estLivreValide retourne true pour un livre valide', () => {
    const livre: Livre = {
      id: 1,
      titre: 'Test',
      auteur: 'Auteur',
      anneePublication: 2020,
      genre: 'Roman',
    };
    expect(estLivreValide(livre)).toBe(true);
  });

  test('estLivreValide retourne false pour un livre invalide (titre vide)', () => {
    const livre = {
      id: 1,
      titre: '',
      auteur: 'Auteur',
      anneePublication: 2020,
      genre: 'Roman',
    } as Livre;
    expect(estLivreValide(livre)).toBe(false);
  });

  test('formaterTitreLivre formate correctement le titre', () => {
    const livre: Livre = {
      id: 1,
      titre: 'le petit prince',
      auteur: 'Saint-Exupéry',
      anneePublication: 1943,
      genre: 'Conte',
    };
    expect(formaterTitreLivre(livre)).toMatch(/Le petit prince/);
    expect(formaterTitreLivre(livre)).toMatch(/1943/);
  });
});
