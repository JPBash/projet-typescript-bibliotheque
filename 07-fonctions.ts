/**
 * Exercice 07 - Fonctions typées
 *
 * - calculerNombreTotalPages : somme des nbPages (optionnel sur Livre)
 * - filtrerLivresParGenre
 * - trierLivresParAnnee (décroissant)
 * - rechercherLivreParTitre
 */

import { Livre } from './04-interfaceLivre';

type LivreAvecPages = Livre & { nbPages?: number };

export function calculerNombreTotalPages(
  livres: LivreAvecPages[]
): number {
  return livres.reduce((total, livre) => total + (livre.nbPages ?? 0), 0);
}

export function filtrerLivresParGenre(
  livres: Livre[],
  genre: string
): Livre[] {
  return livres.filter((l) => l.genre === genre);
}

export function trierLivresParAnnee(livres: Livre[]): Livre[] {
  return [...livres].sort(
    (a, b) => b.anneePublication - a.anneePublication
  );
}

export function rechercherLivreParTitre(
  livres: Livre[],
  titre: string
): Livre | null {
  const trouve = livres.find(
    (l) => l.titre.toLowerCase() === titre.toLowerCase()
  );
  return trouve ?? null;
}
