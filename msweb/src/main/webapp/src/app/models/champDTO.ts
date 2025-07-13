import {Service} from '@models/service';


export enum TypeChamp {
  STRING = 'STRING',
  FLOAT = 'FLOAT',
  DATE = 'DATE',
  FILE = 'FILE',
  BOOLEAN = 'BOOLEAN',
  ENUMERATION = 'ENUMERATION'
}

export class ChampDTO {
  id?: number; // Optionnel - correspond à Integer côté Java
  nom: string; // Requis
  description?: string; // Optionnel
  type: TypeChamp; // Enum explicite pour éviter les erreurs de type
  valeurs?: string[]; // Pour BOOLEAN, ENUMERATION, ou autres valeurs associées
  serviceId?: Service; // Lien vers un objet Service (optionnel pour création)

  constructor(
    nom: string = '',
    type: TypeChamp = TypeChamp.STRING,
    id?: number,
    description?: string,
    valeurs?: string[],
    serviceId?: Service
  ) {
    this.id = id;
    this.nom = nom;
    this.description = description;
    this.type = type;
    this.valeurs = valeurs;
    this.serviceId = serviceId;
  }
}
