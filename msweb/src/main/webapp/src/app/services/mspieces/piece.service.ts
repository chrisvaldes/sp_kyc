
import { Injectable } from '@angular/core';
import {HttpClient, HttpEvent, HttpParams} from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApplicationConfigService } from '@config/application-config.service';
import {ValeurPiece} from '@models/valeur-piece';
import {ValeurPieceWithUrlDTO} from '@models/valeur-piece-with-url-dto';

@Injectable({
  providedIn: 'root'
})
export class PieceService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api', 'spkycmspiece');
  }
  uploadPiece(valeurPiece: ValeurPiece): Observable<HttpEvent<any>> {
    const formData = new FormData();

    // Champs simples
    formData.append('typePiece', valeurPiece.typePiece);
    formData.append('lieuDelivrance', valeurPiece.lieuDelivrance);
    formData.append('autorite', valeurPiece.autorite);
    formData.append('dateDelivrance', valeurPiece.dateDelivrance instanceof Date
      ? valeurPiece.dateDelivrance.toISOString().substring(0, 10)  // format "YYYY-MM-DD"
      : valeurPiece.dateDelivrance);

    formData.append('dateExpiration', valeurPiece.dateExpiration instanceof Date
      ? valeurPiece.dateExpiration.toISOString().substring(0, 10)
      : valeurPiece.dateExpiration);

    formData.append('clientId', valeurPiece.clientId.toString());
    if (valeurPiece.photo) {
      formData.append('photo', valeurPiece.photo);
    }

    // Fichiers multiples
    valeurPiece.faceAvantFiles?.forEach(file =>
      formData.append('faceAvantFiles', file, file.name)
    );

    valeurPiece.faceArriereFiles?.forEach(file =>
      formData.append('faceArriereFiles', file, file.name)
    );

    // Photo unique
    if (valeurPiece.photoClient) {
      formData.append('photoClient', valeurPiece.photoClient, valeurPiece.photoClient.name);
    }
    console.log("********************")
    console.log("********************")
    console.log("********************")
    console.log("********************")
    console.log("post file : ", formData)
    return this.http.post(`${this.apiUrl}/upload`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }


  uploadPieceFromWeb(valeurPiece: ValeurPiece): Observable<HttpEvent<any>> {
      const formData = new FormData();

      // Champs simples
      formData.append('typePiece', valeurPiece.typePiece);
      formData.append('lieuDelivrance', valeurPiece.lieuDelivrance);
      formData.append('autorite', valeurPiece.autorite);
      formData.append('dateDelivrance', valeurPiece.dateDelivrance instanceof Date
        ? valeurPiece.dateDelivrance.toISOString().substring(0, 10)  // format "YYYY-MM-DD"
        : valeurPiece.dateDelivrance);

      formData.append('dateExpiration', valeurPiece.dateExpiration instanceof Date
        ? valeurPiece.dateExpiration.toISOString().substring(0, 10)
        : valeurPiece.dateExpiration);

      formData.append('clientId', valeurPiece.clientId.toString());
      if (valeurPiece.photo) {
        formData.append('photoClient', valeurPiece.photo);
      }

      // Fichiers multiples
      valeurPiece.faceAvantFiles?.forEach(file =>
        formData.append('faceAvantFiles', file, file.name)
      );

      valeurPiece.faceArriereFiles?.forEach(file =>
        formData.append('faceArriereFiles', file, file.name)
      );

      // Photo unique
      if (valeurPiece.photoClient) {
        formData.append('photoClient', valeurPiece.photoClient, valeurPiece.photoClient.name);
      }
      console.log("********************")
      console.log("********************")
      console.log("********************")
      console.log("********************")
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }
      console.log("post file : ", formData)
      return this.http.post(`${this.apiUrl}/upload`, formData, {
        reportProgress: true,
        observe: 'events'
      });
    }



  remplacerPiece(clientId: number, typePiece: string, nouvellePiece: ValeurPiece): Observable<void> {
    const formData = new FormData();

    // Assurez-vous que les noms des champs correspondent à ceux attendus par votre ValeurPieceDTO en Spring Boot
    // et que les fichiers sont bien inclus.

    // Champs simples pour nouvellePiece (assurez-vous qu'ils correspondent à ValeurPieceDTO côté Spring Boot)
    // IMPORTANT : Le nom des champs ici doit correspondre aux propriétés de votre ValeurPieceDTO en Java.
    // Par exemple, si ValeurPieceDTO a un champ 'typePiece', vous l'ajoutez ici.
    formData.append('typePiece', nouvellePiece.typePiece); // Le typePiece de la nouvelle pièce
    formData.append('lieuDelivrance', nouvellePiece.lieuDelivrance);
    formData.append('autorite', nouvellePiece.autorite);
    formData.append('dateDelivrance', nouvellePiece.dateDelivrance instanceof Date
      ? nouvellePiece.dateDelivrance.toISOString().substring(0, 10)
      : nouvellePiece.dateDelivrance);
    formData.append('dateExpiration', nouvellePiece.dateExpiration instanceof Date
      ? nouvellePiece.dateExpiration.toISOString().substring(0, 10)
      : nouvellePiece.dateExpiration);

    // Ajoutez les fichiers de la nouvelle pièce
    nouvellePiece.faceAvantFiles?.forEach(file =>
      formData.append('faceAvantFiles', file, file.name)
    );
    nouvellePiece.faceArriereFiles?.forEach(file =>
      formData.append('faceArriereFiles', file, file.name)
    );
    if (nouvellePiece.photoClient) {
      formData.append('photoClient', nouvellePiece.photoClient, nouvellePiece.photoClient.name);
    }
    // Si d'autres champs de ValeurPieceDTO sont attendus via @ModelAttribute, ajoutez-les ici.
    // Par exemple: if (nouvellePiece.numeroPiece) { formData.append('numeroPiece', nouvellePiece.numeroPiece); }

    return this.http.post<void>(
      `${this.apiUrl}/clients/${clientId}/pieces/${typePiece}/remplacer`,
      formData
    );
  }


  /**
   * Récupère toutes les pièces d’un client.
   * @param clientId L’ID du client
   */
  getPiecesByClient(clientId: number): Observable<ValeurPieceWithUrlDTO[]> {
    return this.http.get<ValeurPieceWithUrlDTO[]>(
      `${this.apiUrl}/client/${clientId}/pieces`
    );
  }

  /**
   * Récupère les pièces d’un client pour un type précis.
   * @param clientId L’ID du client
   * @param typePiece Le type de pièce (string ou enum selon votre modèle)
   */
  getPiecesByClientAndType(clientId: number, typePiece: string): Observable<ValeurPieceWithUrlDTO[]> {
    return this.http.get<ValeurPieceWithUrlDTO[]>(
      `${this.apiUrl}/client/${clientId}/pieces/${typePiece}`
    );
  }
}
