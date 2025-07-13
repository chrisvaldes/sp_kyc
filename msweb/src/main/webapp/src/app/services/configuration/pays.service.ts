import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from '@config/application-config.service';
import {Pays} from '@models/pays';
import {PaysPagination, UtilisateurPagination} from '@core/request/request.model';
import {createRequestOption} from '@core/request/request-util';
import {Utilisateur} from '@core/auth/Utilisateur.model';
import {Profil} from '@models/profil';
import {Devise} from '@models/devise';
import {Groupe} from '@models/groupe';

export type EntityArrayResponseType = HttpResponse<Pays[]>;

@Injectable({
  providedIn: 'root'
})
export class PaysService {
  private apiUrl = '';
  private apiUrlDevise = "";
  private apiUrlGroupe = "";


  constructor(
    private http: HttpClient, private applicationConfigService: ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/pays', 'spkycmsconfig');
  }

  query(req?: PaysPagination): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req); // transforme les filtres en params
    return this.http.get<Pays[]>(this.apiUrl, {
      params: options,
      observe: 'response',
    });
  }

  creer(pays: { nom: string; devise: { id: number }; groupe: { id: number } }): Observable<Pays> {
    return this.http.post<Pays>(this.apiUrl, pays);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  lister(request?: PaysPagination): Observable<HttpResponse<Pays[]>> {
    const options = createRequestOption(request);
    return this.http.get<Pays[]>(this.apiUrl, {
      params: options,
      observe: 'response',
    });
  }

  modifier(id: number, pays: Pays): Observable<Pays> {
    console.log("----------", this.apiUrl);
    return this.http.put<Pays>(`${this.apiUrl}/${id}`, pays);
  }


  // Créer une nature client
  deviseParId(deviseId: Devise): Observable<Devise> {
    console.log("devise id ", deviseId)
    return this.http.get<Devise>(`${this.apiUrlDevise}/${deviseId}`);
  }


  // Créer une nature client
  groupeParId(groupeId: Groupe): Observable<Groupe> {
    console.log("groupe id ", groupeId)
    return this.http.get<Groupe>(`${this.apiUrlGroupe}/${groupeId}`);
  }
}
