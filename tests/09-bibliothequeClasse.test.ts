/**
 * Tests pour 09-bibliothequeClasse.ts
 * Vérifie la classe Bibliotheque
 */

import { Bibliotheque } from '../09-bibliothequeClasse';
import { Livre } from '../04-interfaceLivre';
import { Utilisateur } from '../05-interfaceUtilisateur';

describe('09-bibliothequeClasse - Classe Bibliotheque', () => {
  let bibliotheque: Bibliotheque;
  const livre1: Livre = {
    id: 1,
    titre: 'Livre Test',
    auteur: 'Auteur',
    anneePublication: 2020,
    genre: 'Roman',
  };
  const user: Utilisateur = {
    id: 1,
    nom: 'Dupont',
    prenom: 'Jean',
    email: 'jean@test.com',
    nbLivresEmpruntes: 0,
  };

  beforeEach(() => {
    bibliotheque = new Bibliotheque('Ma Bibliothèque');
  });

  test('constructor initialise correctement', () => {
    expect(bibliotheque.obtenirNom()).toBe('Ma Bibliothèque');
    expect(bibliotheque.obtenirNombreLivres()).toBe(0);
  });

  test('ajouterLivre ajoute un livre', () => {
    bibliotheque.ajouterLivre(livre1);
    expect(bibliotheque.obtenirNombreLivres()).toBe(1);
  });

  test('supprimerLivre retire un livre existant', () => {
    bibliotheque.ajouterLivre(livre1);
    const supprime = bibliotheque.supprimerLivre(1);
    expect(supprime).toBe(true);
    expect(bibliotheque.obtenirNombreLivres()).toBe(0);
  });

  test('supprimerLivre retourne false pour un livre inexistant', () => {
    const supprime = bibliotheque.supprimerLivre(999);
    expect(supprime).toBe(false);
  });

  test('rechercherParTitre trouve un livre', () => {
    bibliotheque.ajouterLivre(livre1);
    const trouve = bibliotheque.rechercherParTitre('Livre Test');
    expect(trouve).toHaveLength(1);
    expect(trouve[0].titre).toBe('Livre Test');
  });

  test('rechercherParTitre retourne tableau vide si non trouvé', () => {
    const trouve = bibliotheque.rechercherParTitre('Inexistant');
    expect(trouve).toHaveLength(0);
  });

  test('emprunterLivre et retournerLivre fonctionnent', () => {
    bibliotheque.ajouterLivre(livre1);
    const emprunte = bibliotheque.emprunterLivre(1, user);
    expect(emprunte).toBe(true);
    const retourne = bibliotheque.retournerLivre(1);
    expect(retourne).toBe(true);
  });
});
