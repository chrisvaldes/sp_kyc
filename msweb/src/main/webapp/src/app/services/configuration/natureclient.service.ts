import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {ApplicationConfigService} from '@config/application-config.service';
import {Profil} from '@models/profil';
import {Natureclient} from '@models/natureclient';

/*
* export interface NatureClient {
  id: number;
  nom: string;
  serviceId: number;
  profil: Profil;

}*/

@Injectable({
  providedIn: 'root'
})
export class NatureclientService {

  constructor(private http: HttpClient, private applicationConfigService : ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/natureclient', "spkycmsconfig"),
      this.apiUrlProfil = this.applicationConfigService.getEndpointFor("api/profil", "spkycmsconfig")
  }

  private apiUrl = "";

  private apiUrlProfil = "";

  // Créer une nature client
  creer(natureClient: { id: number; nom: string }): Observable<Natureclient> {
    return this.http.post<Natureclient>(this.apiUrl, natureClient);
  }

  // Créer une nature client
  // profilParId(profilId: Profil): Observable<Profil> {
  //   console.log("profil id ", profilId)
  //   return this.http.get<Profil>(`${this.apiUrlProfil}/${profilId}`);
  // }

  // Supprimer une nature client
  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  // Lister toutes les natures clients
  listerNatureClients(): Observable<Natureclient[]> {
    return this.http.get<Natureclient[]>(this.apiUrl);
  }

  // Modifier une nature client
  modifier(id: number, natureClient: Natureclient): Observable<Natureclient> {
    return this.http.put<Natureclient>(`${this.apiUrl}/${id}`, natureClient);
  }


}
