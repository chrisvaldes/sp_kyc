import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from '@config/application-config.service';
import {Service} from '@models/service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private apiUrl = '';

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api', 'spkycmsuaa');
  }

  /**
   * Crée un nouveau service.
   * @param service Le service à créer.
   * @returns Un Observable du service créé.
   */
  create(service: Service): Observable<Service> {
    return this.http.post<Service>(`${this.apiUrl}/service`, service);
  }

  /**
   * Récupère un service par son ID.
   * @param id L'ID du service à récupérer.
   * @returns Un Observable du service.
   */
  getById(id: number): Observable<Service> {
    return this.http.get<Service>(`${this.apiUrl}/${id}`);
  }

  /**
   * Récupère tous les services.
   * @returns Un Observable du tableau des services.
   */
  getAll(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

  /**
   * Modifie un service existant.
   * @param id L'ID du service à modifier.
   * @param service Le service avec les informations mises à jour.
   * @returns Un Observable du service modifié.
   */
  update(id: number, service: Service): Observable<Service> {
    return this.http.put<Service>(`${this.apiUrl}/${id}`, service);
  }

  /**
   * Supprime un service par son ID.
   * @param id L'ID du service à supprimer.
   * @returns Un Observable de void.
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
