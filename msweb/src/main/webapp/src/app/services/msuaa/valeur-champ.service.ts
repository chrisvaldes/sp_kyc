import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from '@config/application-config.service';
import {ValeurChamp} from '@models/valeur-champ';

@Injectable({
  providedIn: 'root'
})
export class ValeurChampService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api', 'spkycmsuaa');
  }

  create(valeurChamp: ValeurChamp): Observable<ValeurChamp> {
    return this.http.post<ValeurChamp>(`${this.apiUrl}/valeur-champs`, valeurChamp);
  }

  getById(id: number): Observable<ValeurChamp> {
    return this.http.get<ValeurChamp>(`${this.apiUrl}/valeur-champs/${id}`);
  }
  getValeurChampsByClientId(idClient: number): Observable<ValeurChamp[]> {
    // Construction de l'URL complète pour la requête GET
    const url = `${this.apiUrl}/valeur-champs/client/${idClient}`;

    // Effectue la requête GET et s'attend à recevoir un tableau de ValeurChampDTO
    return this.http.get<ValeurChamp[]>(url);
  }

  getAll(): Observable<ValeurChamp[]> {
    return this.http.get<ValeurChamp[]>(`${this.apiUrl}/valeur-champs`);
  }

  update(id: number, valeurChamp: ValeurChamp): Observable<ValeurChamp> {
    return this.http.put<ValeurChamp>(`${this.apiUrl}/valeur-champs/${id}`, valeurChamp);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/valeur-champs/${id}`);
  }
}
