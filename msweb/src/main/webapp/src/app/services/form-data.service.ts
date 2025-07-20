import { Injectable } from '@angular/core';
// Assurez-vous que le chemin est correct pour Client et les autres modèles
import {Client} from '@models/client-dynamic'; // Assurez-vous d'importer Iclient si vous l'utilisez
import {BehaviorSubject, Observable} from 'rxjs';
import {ChampDTO} from '@models/champDTO'; // Utilisez ChampDTO si c'est le type réel pour les champs dynamiques
import {Champ} from '@models/champ';
import { IClient } from '@models/client'; // Si Champ est un type différent de ChampDTO

// Importez l'énumération Statut depuis sa définition ou définissez-la ici si elle est exclusive à ce service
// Si Statut est définie dans un fichier commun, assurez-vous de l'importer de là.
export enum Statut {
  Actif = 'Actif',
  Inactif = 'Inactif',
  Attente = 'Attente'
}

// Étendez Partial<Iclient> pour inclure tous les champs du client final
// et ajoutez les champs spécifiques au formulaire ou temporaires.
export interface IClientFormData extends Partial<IClient> {
  // Champs spécifiques aux formulaires ou avec des noms légèrement différents
  // Si Iclient contient déjà 'nom', 'prenom', etc., ils sont déjà inclus via Partial<Iclient>
  // Ajoutez ici les champs qui sont spécifiques à l'état du formulaire mais pas directement dans Iclient,
  // ou ceux qui ont un type différent (ex: File pour les uploads).

  // Champs de l'étape 1 (ajoutés/clarifiés)
  nom?: string; // Explicitement ajouté pour la clarté, bien que dans Partial<Iclient>
  prenom?: string; // Explicitement ajouté pour la clarté
  email?: string;
  telephone?: string;
  dateNaissance?: string; // Le type 'string' est souvent utilisé pour les inputs de type 'date' HTML
  lieuNaissance?: string;
  solde?: number; // Nouveau champ
  statutClient?: Statut; // Nouveau champ (renommé pour éviter le conflit si Iclient a déjà 'statut')

  // Champs de l'étape 2 (pièce d'identité)
  typePieceIdentite?: string; // Peut être 'CNI' ou 'Passport'
  numeroPieceIdentite?: string;
  dateDelivrance?: string;
  dateExpiration?: string;
  lieuDelivrance?: string;

  // Champs de l'étape 3 (profil et nature)
  profil?: any; // Ou type `Profil` si importé
  natureClient?: any; // Ou type `NatureClientProfil` si importé
  selectedService?: any; // Assurez-vous du type correct pour 'selectedService' si utilisé

  // Champs de l'étape 4 (fichiers)
  photo?: File | null;
  fichierPieceIdentiteRecto?: File | null;
  fichierPieceIdentiteVerso?: File | null;

  // Champs dynamiques
  dynamicFields?: { [key: string]: any };

  // Autres champs que vous avez mentionnés dans resetFormData() et qui pourraient être dans Iclient
  indicatifTelephone?: string; // Si ce n'est pas dans Iclient
  prenomsPere?: string; // Si ce n'est pas dans Iclient
  nomMere?: string; // Si ce n'est pas dans Iclient
  prenomsMere?: string; // Si ce n'est pas dans Iclient
}


@Injectable({
  providedIn: 'root'
})
export class FormDataService {
  private formData = new BehaviorSubject<IClientFormData>({
    // Initialisation avec des valeurs par défaut complètes
    nom: '',
    prenom: '',
    dateNaissance: '',
    email: '',
    telephone: '',
    lieuNaissance: '', // Assurez-vous que ce champ est bien initialisé
    solde: 0, // Initialisation du nouveau champ
    statutClient: Statut.Attente, // Initialisation du nouveau champ

    profil: null,
    natureClient: null,
    selectedService: null,
    typePieceIdentite: '',
    numeroPieceIdentite: '',
    dateDelivrance: '',
    dateExpiration: '',
    lieuDelivrance: '',
    photo: null,
    fichierPieceIdentiteRecto: null,
    fichierPieceIdentiteVerso: null,
    dynamicFields: {},

    // Assurez-vous d'initialiser tous les champs que vous prévoyez d'utiliser dans l'interface
    indicatifTelephone: '+237', // Si c'est un champ utilisé
    prenomsPere: '',
    nomMere: '',
    prenomsMere: '',
    // ... d'autres champs avec leurs valeurs par défaut ...
  });

  // Utiliser ChampDTO si c'est le type réel des objets retournés par le service
  // qui construit les champs dynamiques.
  private dynamicFormFields = new BehaviorSubject<Champ[]>([]); // Changé de Champ[] à ChampDTO[]


  currentFormData: Observable<IClientFormData> = this.formData.asObservable();
  dynamicFormFields$: Observable<Champ[]> = this.dynamicFormFields.asObservable();


  constructor() { }

  updateFormData(data: Partial<IClientFormData>): void { // Utiliser Partial<IClientFormData> pour le type
    const current = this.formData.getValue();
    this.formData.next({ ...current, ...data });
    console.log('FormData updated:', this.formData.getValue());
  }

  getFormData(): IClientFormData {
    return this.formData.getValue();
  }

  resetFormData(): void {
    // Réinitialisation complète à l'état initial
    this.formData.next({
      nom: '',
      prenom: '',
      dateNaissance: '',
      email: '',
      indicatifTelephone: '+237', // Assurez-vous que ce champ est utilisé si vous le réinitialisez
      telephone: '',
      profil: null,
      natureClient: null,
      selectedService: null,
      typePieceIdentite: '',
      numeroPieceIdentite: '',
      dateDelivrance: '',
      dateExpiration: '',
      lieuDelivrance: '',
      prenomsPere: '',
      nomMere: '',
      prenomsMere: '',
      photo: null,
      fichierPieceIdentiteRecto: null,
      fichierPieceIdentiteVerso: null,
      solde: 0, // Réinitialisation du nouveau champ
      statutClient: Statut.Attente, // Réinitialisation du nouveau champ
      dynamicFields: {}
    });
    this.dynamicFormFields.next([]); // Réinitialise également les champs dynamiques
  }

  updateDynamicField(fieldName: string, value: any): void {
    const current = this.formData.getValue();
    const updatedDynamicFields = { ...current.dynamicFields, [fieldName]: value };
    this.formData.next({ ...current, dynamicFields: updatedDynamicFields });
    console.log(`Dynamic field '${fieldName}' updated:`, updatedDynamicFields);
  }

  setDynamicFormFields(champs: Champ[]): void { // Changé de Champ[] à ChampDTO[]
    this.dynamicFormFields.next(champs);
  }

  // Ajout d'une méthode pour récupérer les champs dynamiques si besoin
  getDynamicFormFields(): ChampDTO[] { // Ajout de cette méthode
    return this.dynamicFormFields.getValue();
  }
}
