import { NatureClientProfil } from "./natureClientProfil";
import { Profil } from "./profil";
import { Natureclient } from '@models/natureclient';

export enum Statut {
  Attente = 'ATTENTE',
  Actif = 'ACTIF',
  Bloque = 'BLOQUE',
  Inactif = 'INACTIF'
}

export interface IClient {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  ville: string;
  solde: number;
  lieuNaissance: string;
  dateNaissance: string;
  countryIsoCode: string;
  motif: string;
  isblaclist: boolean;
  profil: Profil;
  numeroCni: number;
  statut: string; // Gardé comme string selon votre Iclient
  natureClient: Natureclient;
  dateCreation ?: Date | undefined;
  isFromWeb: boolean;
  vueParAdmin: boolean; 
}

export class Client implements IClient {
  // CE CONSTRUCTEUR ACCEPTE UN OBJET DE CONFIGURATION UNIQUE
  constructor(data?: {
    id?: number;
    nom?: string;
    prenom?: string;
    email?: string;
    telephone?: string;
    ville?: string;
    solde?: number;
    lieuNaissance?: string;
    dateNaissance?: string;
    countryIsoCode?: string;
    motif?: string;
    isblaclist?: boolean;
    profil?: Profil;
    numeroCni?: number;
    statut?: string; // Type string ici pour correspondre à Iclient
    natureClient?: Natureclient;
    isFromWeb: boolean;
    vueParAdmin: boolean;
    dateCreation ?: Date | undefined;
  }) {
    this.id = data?.id ?? 0;
    this.nom = data?.nom ?? '';
    this.prenom = data?.prenom ?? '';
    this.email = data?.email ?? '';
    this.telephone = data?.telephone ?? '';
    this.ville = data?.ville ?? '';
    this.solde = data?.solde ?? 0;
    this.lieuNaissance = data?.lieuNaissance ?? '';
    this.dateNaissance = data?.dateNaissance ?? '';
    this.countryIsoCode = data?.countryIsoCode ?? '';
    this.motif = data?.motif ?? '';
    this.isblaclist = data?.isblaclist ?? false;
    this.profil = data?.profil ?? {} as Profil;
    this.numeroCni = data?.numeroCni ?? 0;
    this.statut = data?.statut ?? ''; // Initialisation comme string vide par défaut
    this.natureClient = data?.natureClient ?? {} as Natureclient;
    this.isFromWeb = data?.isFromWeb ?? false;
    this.vueParAdmin = data?.vueParAdmin ?? false;
    this.dateCreation = data?.dateCreation ?? undefined;
  }
  isFromWeb: boolean;
  vueParAdmin: boolean;
  dateCreation ?: Date | undefined;
  countryIsoCode: string;
  dateNaissance: string;
  email: string;
  id: number;
  isblaclist: boolean;
  lieuNaissance: string;
  motif: string;
  natureClient: Natureclient;
  nom: string;
  numeroCni: number;
  prenom: string;
  profil: Profil;
  solde: number;
  statut: string;
  telephone: string;
  ville: string;
}
