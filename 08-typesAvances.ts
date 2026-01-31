/**
 * Exercice 08 - Types avancés (unknown, never)
 *
 * - validerDonneesLivre : unknown -> { valid: true, data } | { valid: false, error }
 * - assertNever : pour l'exhaustivité des switch
 * - fusionnerMetadata : fusion de deux objets Record
 */

import { Livre } from './04-interfaceLivre';

interface ValidationSuccess {
  valid: true;
  data: Livre;
}

interface ValidationError {
  valid: false;
  error: string;
}

type ValidationResult = ValidationSuccess | ValidationError;

function isLivre(obj: unknown): obj is Livre {
  if (typeof obj !== 'object' || obj === null) return false;
  const o = obj as Record<string, unknown>;
  return (
    typeof o.id === 'number' &&
    typeof o.titre === 'string' &&
    o.titre.trim().length > 0 &&
    typeof o.auteur === 'string' &&
    o.auteur.trim().length > 0 &&
    typeof o.anneePublication === 'number' &&
    typeof o.genre === 'string'
  );
}

export function validerDonneesLivre(donnees: unknown): ValidationResult {
  if (!isLivre(donnees)) {
    return {
      valid: false,
      error: 'Données invalides: titre et auteur requis',
    };
  }
  return { valid: true, data: donnees };
}

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

export function fusionnerMetadata<T extends object, U extends object>(
  obj1: T,
  obj2: U
): T & U {
  return { ...obj1, ...obj2 };
}
