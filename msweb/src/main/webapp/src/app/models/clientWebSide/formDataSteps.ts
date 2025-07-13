import { Natureclient } from "@models/natureclient";
import { Profil } from "@models/profil";

export interface Step1Data {
  nom: string;
  prenom: string;
  dateNaissance: string;
  email: string;
  telephone: string;
  solde?: number;
  countryIsoCode?: string;
  motif: string;
  isblaclist: boolean;
  profil ?: Profil;
  numeroCni: number;
  statut: string; // Gardé comme string selon votre Iclient
  natureClient ?: Natureclient;
}

export interface Step2Data {
  //   typePiece: 'CNI' | 'Passeport' | 'Permis'; // si tu veux plus tard étendre
  typePiece: string;
}

export interface Step3Data {
  numeroPiece: number;
  dateDelivrance: string;
  dateExpiration: string;
  lieuNaissance: string;
}

export interface Step4Data {
  photo: File;
  recto: File;
  verso: File;
}

export interface FormulaireComplet {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
  step4: Step4Data;
}
