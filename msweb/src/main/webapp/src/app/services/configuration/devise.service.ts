import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Devise} from '@models/devise';
import {environment} from '../../../environments/environment.development';
import { ApplicationConfigService } from '@config/application-config.service';

@Injectable({
  providedIn: 'root'
})
export class DeviseService {

  // private apiUrl = `${environment.gateway}spkycmsconfig/api/devise`;
  private apiUrl = "";

  constructor(private http: HttpClient, private applicationConfigService : ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/devise', 'spkycmsconfig')
  }

  lister(): Observable<Devise[]> {
    return this.http.get<Devise[]>(this.apiUrl);
  }

  getById(id: number): Observable<Devise> {
    return this.http.get<Devise>(`${this.apiUrl}/${id}`);
  }

  creer(devise: Devise): Observable<Devise> {
    return this.http.post<Devise>(this.apiUrl, devise);
  }

  modifier(id: number | null | undefined, devise: Devise): Observable<Devise> {
    return this.http.put<Devise>(`${this.apiUrl}/${id}`, devise);
  }

  supprimer(id: number | null | undefined): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }}
