export class ValeurPieceWithUrlDTO {
  id?: number;
  nom?: string;
  typePiece?: string; // Utilisez 'TypePiece' si vous avez un enum côté Angular
  lieuDelivrance?: string;
  autorite?: string;
  dateDelivrance?: string;    // Format ISO string (ex : "2025-06-03")
  dateExpiration?: string;
  dateUpload?: string;
  clientId?: number;

  faceAvantUrl?: string;
  faceArriereUrl?: string;
  photoClientUrl?: string;

  constructor(
    id?: number,
    nom?: string,
    typePiece?: string,
    lieuDelivrance?: string,
    autorite?: string,
    dateDelivrance?: string,
    dateExpiration?: string,
    dateUpload?: string,
    clientId?: number,
    faceAvantUrl?: string,
    faceArriereUrl?: string,
    photoClientUrl?: string
  ) {
    this.id = id;
    this.nom = nom;
    this.typePiece = typePiece;
    this.lieuDelivrance = lieuDelivrance;
    this.autorite = autorite;
    this.dateDelivrance = dateDelivrance;
    this.dateExpiration = dateExpiration;
    this.dateUpload = dateUpload;
    this.clientId = clientId;
    this.faceAvantUrl = faceAvantUrl;
    this.faceArriereUrl = faceArriereUrl;
    this.photoClientUrl = photoClientUrl;
  }
}
