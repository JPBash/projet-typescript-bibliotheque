/**
 * Exercice 06 - Types union
 *
 * - ResultatRecherche : Livre | 'Aucun résultat'
 * - afficherResultat : affiche selon le type
 * - parseIdentifiant : string -> number | null
 * - typeSupport : extension -> 'PDF' | 'EPUB' | 'AUDIO' | 'INCONNU'
 */

import { Livre } from './04-interfaceLivre';

export type ResultatRecherche = Livre | 'Aucun résultat';

export function afficherResultat(resultat: ResultatRecherche): string {
  if (resultat === 'Aucun résultat') {
    return 'Aucun résultat';
  }
  return `Livre: ${resultat.titre} - ${resultat.auteur} (${resultat.anneePublication})`;
}

export function parseIdentifiant(value: string): number | null {
  const num = parseInt(value, 10);
  return isNaN(num) ? null : num;
}

export type TypeFichier = 'PDF' | 'EPUB' | 'AUDIO' | 'INCONNU';

export function typeSupport(extension: string): TypeFichier {
  switch (extension.toLowerCase()) {
    case 'pdf':
      return 'PDF';
    case 'epub':
      return 'EPUB';
    case 'mp3':
    case 'wav':
    case 'ogg':
      return 'AUDIO';
    default:
      return 'INCONNU';
  }
}
