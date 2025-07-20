import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { Client } from '@models/client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = ''; // ajuste selon ton proxy backend

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {  
      this.apiUrl = applicationConfigService.getEndpointFor("/api/client", "spkycmsclient");
  }

getNotifications(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/non-vus`);
  }

  getNotificationCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }

  marquerCommeVu(idClient: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/vu/${idClient}`, {});
  }
}
