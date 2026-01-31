/**
 * Tests pour 05-interfaceUtilisateur.ts
 * Vérifie l'interface Utilisateur et les fonctions associées
 */

import {
  Utilisateur,
  creerUtilisateur,
  obtenirNomComplet,
  peutEmprunter,
} from '../05-interfaceUtilisateur';

describe('05-interfaceUtilisateur - Interface Utilisateur', () => {
  test('Utilisateur doit avoir id, nom, prenom, email, nbLivresEmpruntes', () => {
    const user: Utilisateur = {
      id: 1,
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean@example.com',
      nbLivresEmpruntes: 0,
    };
    expect(user.id).toBe(1);
    expect(user.nom).toBe('Dupont');
    expect(user.prenom).toBe('Jean');
    expect(user.email).toBe('jean@example.com');
    expect(user.nbLivresEmpruntes).toBe(0);
  });

  test('creerUtilisateur crée un utilisateur valide', () => {
    const user = creerUtilisateur(1, 'Martin', 'Marie', 'marie@example.com');
    expect(user).toMatchObject({
      id: 1,
      nom: 'Martin',
      prenom: 'Marie',
      email: 'marie@example.com',
      nbLivresEmpruntes: 0,
    });
  });

  test('obtenirNomComplet retourne "Prénom Nom"', () => {
    const user: Utilisateur = {
      id: 1,
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean@example.com',
      nbLivresEmpruntes: 0,
    };
    expect(obtenirNomComplet(user)).toBe('Jean Dupont');
  });

  test('peutEmprunter retourne true si nbLivresEmpruntes < 5', () => {
    const user: Utilisateur = {
      id: 1,
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean@example.com',
      nbLivresEmpruntes: 3,
    };
    expect(peutEmprunter(user)).toBe(true);
  });

  test('peutEmprunter retourne false si nbLivresEmpruntes >= 5', () => {
    const user: Utilisateur = {
      id: 1,
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean@example.com',
      nbLivresEmpruntes: 5,
    };
    expect(peutEmprunter(user)).toBe(false);
  });
});
