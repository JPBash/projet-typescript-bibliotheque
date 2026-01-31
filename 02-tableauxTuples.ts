/**
 * Exercice 02 - Tableaux et tuples
 *
 * - genresDisponibles : tableau de strings (genres littéraires)
 * - premierLivre : tuple [titre, auteur, annee]
 * - coordonneesBibliotheque : tuple [latitude, longitude]
 * - heuresOuverture : tuple [heureOuverture, heureFermeture]
 */

export const genresDisponibles: string[] = [
  'Roman',
  'BD',
  'Conte',
  'Science-fiction',
  'Histoire',
  'Documentaire',
];

export const premierLivre: [string, string, number] = [
  'Le Petit Prince',
  'Antoine de Saint-Exupéry',
  1943,
];

export const coordonneesBibliotheque: [number, number] = [48.8566, 2.3522];

export const heuresOuverture: [number, number] = [9, 18];
