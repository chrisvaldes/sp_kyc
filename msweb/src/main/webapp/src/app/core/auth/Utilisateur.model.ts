// données à manipuler sur un utilisateur quand il se connecte

import { Application} from '@models/application';

export enum Role {
  ADMIN = 'ADMIN',
  BACKOFFICE = 'BACKOFFICE'
}
export class Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  dateDeNaissance: Date;
  email: string;
  telephone: string;
  motDePasse: string;
  adresse: string;
  role: Role;
  application: Application;
  isActive: string;

  constructor(
    id: number,
    nom: string,
    prenom: string,
    dateDeNaissance: Date,
    email: string,
    telephone: string,
    motDePasse: string,
    adresse: string,
    role: Role,
    application: Application,
    isActive: string
  ) {
    this.id = id;
    this.nom = nom;
    this.prenom = prenom;
    this.dateDeNaissance = dateDeNaissance;
    this.email = email;
    this.telephone = telephone;
    this.motDePasse = motDePasse;
    this.adresse = adresse;
    this.role = role;
    this.application = application;
    this.isActive = isActive;
  }
}
