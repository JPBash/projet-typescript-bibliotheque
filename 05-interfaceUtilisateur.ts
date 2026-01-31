/**
 * Exercice 05 - Interface Utilisateur
 *
 * Définir l'interface Utilisateur et implémenter :
 * - creerUtilisateur
 * - obtenirNomComplet (format "Prénom Nom")
 * - peutEmprunter (limite de 5 livres)
 */

export interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  nbLivresEmpruntes: number;
}

export function creerUtilisateur(
  id: number,
  nom: string,
  prenom: string,
  email: string
): Utilisateur {
  return {
    id,
    nom,
    prenom,
    email,
    nbLivresEmpruntes: 0,
  };
}

export function obtenirNomComplet(utilisateur: Utilisateur): string {
  return `${utilisateur.prenom} ${utilisateur.nom}`;
}

export function peutEmprunter(utilisateur: Utilisateur): boolean {
  return utilisateur.nbLivresEmpruntes < 5;
}
