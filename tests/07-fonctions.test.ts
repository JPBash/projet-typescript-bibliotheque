/**
 * Tests pour 07-fonctions.ts
 * Vérifie les fonctions typées
 */

import {
  calculerNombreTotalPages,
  filtrerLivresParGenre,
  trierLivresParAnnee,
  rechercherLivreParTitre,
} from '../07-fonctions';
import { Livre } from '../04-interfaceLivre';

describe('07-fonctions - Fonctions typées', () => {
  const livresTest: Livre[] = [
    { id: 1, titre: 'Livre A', auteur: 'Auteur A', anneePublication: 2020, genre: 'Roman' },
    { id: 2, titre: 'Livre B', auteur: 'Auteur B', anneePublication: 2018, genre: 'Roman' },
    { id: 3, titre: 'Livre C', auteur: 'Auteur C', anneePublication: 2022, genre: 'BD' },
  ];

  test('calculerNombreTotalPages retourne la somme des pages (si pages existe) ou 0', () => {
    const livresAvecPages = livresTest.map((l) => ({ ...l, nbPages: 100 }));
    const total = calculerNombreTotalPages(livresAvecPages);
    expect(total).toBe(300);
  });

  test('filtrerLivresParGenre filtre correctement par genre', () => {
    const romans = filtrerLivresParGenre(livresTest, 'Roman');
    expect(romans).toHaveLength(2);
    expect(romans.every((l) => l.genre === 'Roman')).toBe(true);
  });

  test('trierLivresParAnnee trie par année décroissante', () => {
    const tries = trierLivresParAnnee([...livresTest]);
    expect(tries[0].anneePublication).toBe(2022);
    expect(tries[1].anneePublication).toBe(2020);
    expect(tries[2].anneePublication).toBe(2018);
  });

  test('rechercherLivreParTitre trouve un livre existant', () => {
    const trouve = rechercherLivreParTitre(livresTest, 'Livre B');
    expect(trouve).not.toBeNull();
    expect(trouve?.titre).toBe('Livre B');
  });

  test('rechercherLivreParTitre retourne null pour un livre inexistant', () => {
    const nonTrouve = rechercherLivreParTitre(livresTest, 'Inexistant');
    expect(nonTrouve).toBeNull();
  });
});
