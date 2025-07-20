import {Application} from '@models/application';

export class RegisterRequest {
  nom?: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  motDePasse?: string;
  adresse?: string;
  dateDeNaissance?: string;
  applicationId?: Application;

  constructor(
    nom?: string,
    prenom?: string,
    email?: string,
    telephone?: string,
    motDePasse?: string,
    adresse?: string,
    dateDeNaissance?: string,
    applicationId?: Application
  ) {
    this.nom = nom;
    this.prenom = prenom;
    this.email = email;
    this.telephone = telephone;
    this.motDePasse = motDePasse;
    this.adresse = adresse;
    this.dateDeNaissance = dateDeNaissance;
    this.applicationId = applicationId;
  }
}
