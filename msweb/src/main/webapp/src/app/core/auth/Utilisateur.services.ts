import { Injectable, signal, Signal } from '@angular/core';
import { Observable, ReplaySubject, catchError, map, of, shareReplay, switchMap, tap } from 'rxjs';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import { Router } from '@angular/router';
import { StateStorageService } from "./state-storage.service";
import { ApplicationConfigService } from '../../config/application-config.service';
import { Utilisateur } from './Utilisateur.model';
import {environment} from '../../../environments/environment.development';
import {RegisterRequest} from '@models/register-request';
import {LoginRequest} from '@models/loginRequest';
import {AuthReponse} from '@models/auth-reponse';
import {UtilisateurPagination} from '@core/request/request.model';
import {createRequestOption} from '@core/request/request-util';
@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService,
    private router: Router
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/utilisateur', 'spkycmsuaa');
  }

  /**
   * Liste tous les utilisateurs.
   * @returns Observable<Utilisateur[]>
   */
  listerUtilisateur(request?:UtilisateurPagination): Observable<HttpResponse<Utilisateur[]>> {
    const options=createRequestOption(request);
    return this.http.get<Utilisateur[]>(this.apiUrl,{
      params:options,
      observe: "response"
    });
  }

  /**
   * Met à jour un utilisateur existant.
   * @param id L'ID de l'utilisateur à modifier.
   * @param dto Les données mises à jour de l'utilisateur.
   * @returns Observable<Utilisateur>
   */
  modifierUtilisateur(id: number, dto: Utilisateur): Observable<Utilisateur> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<Utilisateur>(url, dto);
  }
  desactivate(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/desactivate/${id}`);
  }


}
