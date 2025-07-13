export enum TypePiece {
  PASSEPORT = 'PASSEPORT',
  CNI = 'CNI',
}

export interface ValeurPiece {
  // Fichiers d'entrée (upload)
  faceAvantFiles?: File[];      // Fichiers recto (face avant)
  faceArriereFiles?: File[];    // Fichiers verso (face arrière)
  photoClient?: File;           // Photo du client (upload)

  // Données principales
  typePiece: TypePiece;
  lieuDelivrance: string;
  autorite: string;
  dateDelivrance: Date | string;   // Date JS ou string format "YYYY-MM-DD"
  dateExpiration: Date | string;
  clientId: number;
  photo?: string;                  // Chaîne base64 ou URL

  // Champs générés en sortie (lecture seule)
  nom?: string;            // Pattern bucket_UUID[_single|_double]
  faceAvant?: string;      // URL MinIO pour la face avant
  faceArriere?: string;    // URL MinIO pour la face arrière
  dateUpload?: Date | string;
}
