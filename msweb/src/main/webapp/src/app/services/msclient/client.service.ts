import { Injectable } from '@angular/core';
import {HttpClient, HttpParams, HttpResponse} from '@angular/common/http';
import {ApplicationConfigService} from '@config/application-config.service';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';
import {Client} from '@models/client';
import {createRequestOption} from '@core/request/request-util';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/client', 'spkycmsclient');
  }

  creerClient(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }

  modifierClient(id: number, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client);
  }

  debloquerClient(id: number): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}/activer`, null, { responseType: 'text' });
  }


  supprimerClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  listerClients(request?: any): Observable<HttpResponse<Client[]>> {
    const options = createRequestOption(request);
    return this.http.get<Client[]>(this.apiUrl, {
      params: options,
      observe: 'response',
    });
  }

  bloquerClient(id: number, motif: string): Observable<string> {
    const params = new HttpParams().set('motif', motif);
    return this.http.put(`${this.apiUrl}/${id}/motif`, null, { params, responseType: 'text' });
  }

  afficherClient(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`);
  }

  afficherClientParBlacklist(isblaclist: boolean): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/isblacklist/${isblaclist}`);
  }

  changerStatutClient(id: number, isblaclist: boolean): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}/isblacklist`, null, {
      params: new HttpParams().set('isblaclist', isblaclist.toString()),
    });
  }

  soldeClient(id: number): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/${id}/solde`);
  }

  crediterSolde(id: number, montant: number): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/${id}/crediter-solde`, null, {
      params: new HttpParams().set('montant', montant.toString()),
    });
  }

  debiterSolde(id: number, montant: number): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/${id}/debiter-solde`, null, {
      params: new HttpParams().set('montant', montant.toString()),
    });
  }

  getClientByNumeroCni(numeroCni: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/by-cni/${numeroCni}`);
  }
}
