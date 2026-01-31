/**
 * Exercice 04 - Interface Livre
 *
 * Définir l'interface Livre et implémenter les fonctions :
 * - creerLivre
 * - estLivreValide (titre et auteur non vides)
 * - formaterTitreLivre (ex: "Titre (Année)")
 */

export interface Livre {
  id: number;
  titre: string;
  auteur: string;
  anneePublication: number;
  genre: string;
}

export function creerLivre(
  id: number,
  titre: string,
  auteur: string,
  anneePublication: number,
  genre: string
): Livre {
  return {
    id,
    titre,
    auteur,
    anneePublication,
    genre,
  };
}

export function estLivreValide(livre: Livre): boolean {
  return (
    livre.titre.trim().length > 0 && livre.auteur.trim().length > 0
  );
}

export function formaterTitreLivre(livre: Livre): string {
  const titreCapitalise =
    livre.titre.charAt(0).toUpperCase() + livre.titre.slice(1);
  return `${titreCapitalise} (${livre.anneePublication})`;
}
