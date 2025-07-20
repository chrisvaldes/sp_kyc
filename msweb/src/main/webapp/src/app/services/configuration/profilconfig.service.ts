import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from '@config/application-config.service';
import {ProfilConfig} from '@models/ProfilConfig';
import {Profilconfigresponsedto} from '@models/profilconfigresponsedto';

@Injectable({
  providedIn: 'root'
})
export class ProfilConfigService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/profilconfig', 'spkycmsconfig');
  }

  lister(): Observable<Profilconfigresponsedto[]> {
    console.log("pret pour lister");
    return this.http.get<Profilconfigresponsedto[]>(this.apiUrl);
  }

  creer(profilConfig: {
    profil: { id: any };
    groupe: { id: any };
    natureClient: { id: any };
    typeOperationId: number;
    duree: any;
    nbrMaxOperation: number;
    montantMaxParOperation: number;
    montantMaxCumule: number;
    serviceId: number
  }): Observable<ProfilConfig> {
    return this.http.post<ProfilConfig>(this.apiUrl, profilConfig);
  }

  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  modifier(id: number, profilConfig: ProfilConfig): Observable<ProfilConfig> {
    return this.http.put<ProfilConfig>(`${this.apiUrl}/${id}`, profilConfig);
  }

}
