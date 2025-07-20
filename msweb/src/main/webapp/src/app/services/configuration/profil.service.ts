import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from '@config/application-config.service';
import { Profil } from '@models/profil';

@Injectable({
  providedIn: 'root'
})
export class ProfilService {
  constructor(private http: HttpClient, private applicationConfigService : ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/profil', "spkycmsconfig")
  }

  private apiUrl = "";

  creer(profil: { nom: string }): Observable<Profil> {
    return this.http.post<Profil>(this.apiUrl, profil);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  lister(): Observable<Profil[]> {
    return this.http.get<Profil[]>(this.apiUrl);
  }

  modifier(id: number, profil: Profil): Observable<Profil> {
    return this.http.put<Profil>(`${this.apiUrl}/${id}`, profil);
  }
}
