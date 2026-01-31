/**
 * Exercice 03 - Énumérations
 *
 * - StatutLivre : DISPONIBLE, EMPRUNTE, EN_RENOVATION
 * - TypeUtilisateur : LECTEUR, BIBLIOTHECAIRE, ADMIN
 * - obtenirLabelStatut : retourne le label français pour chaque statut
 */

export enum StatutLivre {
  DISPONIBLE = 'DISPONIBLE',
  EMPRUNTE = 'EMPRUNTE',
  EN_RENOVATION = 'EN_RENOVATION',
}

export enum TypeUtilisateur {
  LECTEUR = 'LECTEUR',
  BIBLIOTHECAIRE = 'BIBLIOTHECAIRE',
  ADMIN = 'ADMIN',
}

export function obtenirLabelStatut(statut: StatutLivre): string {
  const labels: Record<StatutLivre, string> = {
    [StatutLivre.DISPONIBLE]: 'Disponible',
    [StatutLivre.EMPRUNTE]: 'Emprunté',
    [StatutLivre.EN_RENOVATION]: 'En rénovation',
  };
  return labels[statut];
}
