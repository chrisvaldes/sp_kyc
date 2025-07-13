import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {Groupe} from '@models/groupe';
import {environment} from '../../../environments/environment.development';
import { ApplicationConfigService } from '@config/application-config.service';

@Injectable({
  providedIn: 'root'
})
export class GroupeService {

  private apiUrl = `${environment.gateway}spkycmsconfig/api/groupe`;

  constructor(private http: HttpClient) {}

  lister(): Observable<Groupe[]> {
    return this.http.get<Groupe[]>(this.apiUrl);
  }

  getById(id: number): Observable<Groupe> {
    return this.http.get<Groupe>(`${this.apiUrl}/${id}`);
  }

  creer(groupe: Groupe): Observable<Groupe> {
    console.log("yyyyyyyyyyyyyyyy", groupe);
    return this.http.post<Groupe>(this.apiUrl, groupe, {
      withCredentials: true
    });
  }

  modifier(id: number, groupe: Groupe): Observable<Groupe> {
    return this.http.put<Groupe>(`${this.apiUrl}/${id}`, groupe);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

