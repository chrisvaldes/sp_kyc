import {Profil} from '@models/profil';
import {NatureClientProfil} from '@models/natureClientProfil';
import {Service} from '@models/service';
export enum Statut {
  Actif = 'Actif',
  Inactif = 'Inactif',
  Attente = 'Attente'
}
export interface Client {
  nom: string;
  prenom: string;
  dateNaissance: string;
  email: string;
  indicatifTelephone: string;
  telephone: string;
  profil: Profil | null;
  natureClientProfil: NatureClientProfil | null;
  selectedService: Service | null;
  // Champs pour l'étape 2 (pièce d'identité)
  typePieceIdentite: string;
  numeroPieceIdentite: string;
  // Nouveaux champs à ajouter
  statutClient?: Statut; // Renommé pour éviter le conflit avec 'statut' de Iclient dans la soumission finale
  solde?: number;
  dateDelivrance: string;
  dateExpiration: string;
  lieuDelivrance: string;

  // Champs pour l'étape 4 (documents - maintenant des File)
  photo: File | null;
  fichierPieceIdentiteRecto: File | null; // Renommage pour alignement
  fichierPieceIdentiteVerso: File | null; // Renommage pour alignement

  dynamicFields: { [key: string]: any };
}
