import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Application } from '@models/application';
import { ApplicationConfigService } from '@config/application-config.service';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private apiUrl = '';

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api', 'spkycmsuaa');
  }

  create(application?: Application): Observable<Application> {
    return this.http.post<Application>(`${this.apiUrl}/application`, application);
  }

  getById(id: number): Observable<Application> {
    return this.http.get<Application>(`${this.apiUrl}/application/${id}`);
  }

  getAll(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications`);
  }

  update(id: number, application: Application): Observable<Application> {
    return this.http.put<Application>(`${this.apiUrl}/application/${id}`, application);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/application/${id}`);
  }
}
