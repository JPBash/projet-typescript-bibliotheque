/**
 * Tests pour 03-enums.ts
 * Vérifie les énumérations TypeScript
 */

import { StatutLivre, TypeUtilisateur, obtenirLabelStatut } from '../03-enums';

describe('03-enums - Énumérations', () => {
  test('StatutLivre doit contenir DISPONIBLE, EMPRUNTE, EN_RENOVATION', () => {
    expect(StatutLivre.DISPONIBLE).toBeDefined();
    expect(StatutLivre.EMPRUNTE).toBeDefined();
    expect(StatutLivre.EN_RENOVATION).toBeDefined();
  });

  test('TypeUtilisateur doit contenir LECTEUR, BIBLIOTHECAIRE, ADMIN', () => {
    expect(TypeUtilisateur.LECTEUR).toBeDefined();
    expect(TypeUtilisateur.BIBLIOTHECAIRE).toBeDefined();
    expect(TypeUtilisateur.ADMIN).toBeDefined();
  });

  test('obtenirLabelStatut retourne le bon label pour chaque statut', () => {
    expect(obtenirLabelStatut(StatutLivre.DISPONIBLE)).toBe('Disponible');
    expect(obtenirLabelStatut(StatutLivre.EMPRUNTE)).toBe('Emprunté');
    expect(obtenirLabelStatut(StatutLivre.EN_RENOVATION)).toBe('En rénovation');
  });
});
