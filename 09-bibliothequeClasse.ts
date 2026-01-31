/**
 * Exercice 09 - Classe Bibliotheque
 *
 * Classe avec :
 * - nom, livres, emprunts
 * - ajouterLivre, supprimerLivre
 * - rechercherParTitre
 * - emprunterLivre, retournerLivre
 */

import { Livre } from './04-interfaceLivre';
import { Utilisateur } from './05-interfaceUtilisateur';

interface LivreEmprunte extends Livre {
  statut: 'emprunte';
  empruntePar: Utilisateur;
}

interface LivreDisponible extends Livre {
  statut: 'disponible';
}

type LivreBibliotheque = LivreEmprunte | LivreDisponible;

export class Bibliotheque {
  private _nom: string;
  private _livres: Map<number, LivreBibliotheque>;

  constructor(nom: string) {
    this._nom = nom;
    this._livres = new Map();
  }

  obtenirNom(): string {
    return this._nom;
  }

  obtenirNombreLivres(): number {
    return this._livres.size;
  }

  ajouterLivre(livre: Livre): void {
    this._livres.set(livre.id, { ...livre, statut: 'disponible' });
  }

  supprimerLivre(id: number): boolean {
    const livre = this._livres.get(id);
    if (!livre) return false;
    if (livre.statut === 'emprunte') return false;
    return this._livres.delete(id);
  }

  rechercherParTitre(titre: string): Livre[] {
    const results: Livre[] = [];
    const searchLower = titre.toLowerCase();
    for (const livre of this._livres.values()) {
      if (livre.titre.toLowerCase().includes(searchLower)) {
        results.push(livre);
      }
    }
    return results;
  }

  emprunterLivre(idLivre: number, utilisateur: Utilisateur): boolean {
    const livre = this._livres.get(idLivre);
    if (!livre || livre.statut !== 'disponible') return false;
    if (utilisateur.nbLivresEmpruntes >= 5) return false;

    this._livres.set(idLivre, {
      ...livre,
      statut: 'emprunte',
      empruntePar: utilisateur,
    });
    utilisateur.nbLivresEmpruntes += 1;
    return true;
  }

  retournerLivre(idLivre: number): boolean {
    const livre = this._livres.get(idLivre);
    if (!livre || livre.statut !== 'emprunte') return false;

    livre.empruntePar.nbLivresEmpruntes -= 1;
    const { empruntePar, ...livreBase } = livre;
    this._livres.set(idLivre, { ...livreBase, statut: 'disponible' });
    return true;
  }
}
