import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { IAlerte } from '@models/alerte';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlerteService {

  private apiUrl: string = "";
  private nombreAlertesNonLues$ = new BehaviorSubject<number>(0); // <-- ajouté ici

  constructor(
    private httpClient: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.apiUrl = applicationConfigService.getEndpointFor("api/alerte", "spkycmstransaction");
  }

  public getAlertes(): Observable<IAlerte[]> {
    return this.httpClient.get<IAlerte[]>(this.apiUrl);
  }

  getNombreAlertesNonLues(): Observable<number> {
    return this.nombreAlertesNonLues$.asObservable(); // <-- observe les changements
  }

  // Appelé par les composants pour actualiser manuellement la valeur
  public rafraichirNombreAlertesNonLues(): void {
    this.httpClient.get<number>(`${this.apiUrl}/non-lues/count`).subscribe(count => {
      this.nombreAlertesNonLues$.next(count); // <-- met à jour le stream
    });
  }

  marquerToutCommeLues(): Observable<void> {
    return this.httpClient.post<void>(`${this.apiUrl}/alertes/lire-tout`, {});
  }

  getToutesAlertes(): Observable<IAlerte[]> {
    return this.httpClient.get<IAlerte[]>(`${this.apiUrl}`);
  }

  marquerCommeLue(id: number): Observable<void> {
    return this.httpClient.post<void>(`${this.apiUrl}/alertes/${id}/lire`, {});
  }

}
