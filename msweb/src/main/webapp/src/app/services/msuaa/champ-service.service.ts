import { Injectable } from '@angular/core';
import {ChampDTO} from '@models/champDTO';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {ApplicationConfigService} from '@config/application-config.service';
import {Champ} from '@models/champ';

@Injectable({
  providedIn: 'root'
})
export class ChampService {
  private apiUrl = '';

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api', 'spkycmsuaa');
  }

  /**
   * Crée un nouveau champ.
   * @param champ Le champ à créer.
   * @returns Un Observable du champ créé.
   */
  creerChamp(champ: ChampDTO): Observable<ChampDTO> {
    return this.http.post<ChampDTO>(`${this.apiUrl}/champ`, champ);
  }


  getChampsByServiceId(serviceId: number): Observable<Champ[]> {
    return this.http.get<Champ[]>(`${this.apiUrl}/champservice/${serviceId}`);
  }

}
