import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {BehaviorSubject, catchError, map, Observable, of, switchMap, tap, throwError} from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';
import { Utilisateur } from '@core/auth/Utilisateur.model';
import {ApplicationConfigService} from '@config/application-config.service'; // Import Utilisateur

@Injectable({ providedIn: 'root' })
export class AuthServerProvider {
  private accessTokenKey = 'accessToken';
  private refreshTokenKey = 'refreshToken';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasAccessToken());
  public isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  public currentUserSubject = new BehaviorSubject<Utilisateur | null>(null);
  public currentUser$: Observable<Utilisateur | null> = this.currentUserSubject.asObservable();

  private apiUrl = '';

  constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService, private router: Router) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/', 'spkycmsuaa');
  }

  getToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  register(data: Utilisateur): Observable<any> {
    return this.http.post(`${this.apiUrl}enregistrer`, data);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}login`, credentials).pipe(
      tap((response: any) => {
        this.setAccessToken(response.access_token);
        if (response.refresh_token) {
          this.setRefreshToken(response.refresh_token);
        }
        this.isAuthenticatedSubject.next(true);
      }),
      switchMap((response: any) => {
        // Si login OK, on récupère les infos utilisateur
        if (response && response.access_token) {
          return this.getUserInfo().pipe(
            map(userInfo => ({
              ...response,
              user: userInfo // on enrichit la réponse avec les infos utilisateur
            }))
          );
        } else {
          return of(response);
        }
      }),
      catchError((error) => {
        console.error('Erreur lors de la connexion', error);
        return throwError(() => error);
      })
    );
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  setAccessToken(token: string): void {
    localStorage.setItem(this.accessTokenKey, token);
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem(this.refreshTokenKey, token);
  }

  hasAccessToken(): boolean {
    return !!localStorage.getItem(this.accessTokenKey);
  }

  getUserInfo(): Observable<Utilisateur | null> {
    const accessToken = this.getAccessToken();
    if (!accessToken) {
      return of(null);
    }
    return this.http.get<Utilisateur>(`${this.apiUrl}user-info`).pipe(
      tap((user: Utilisateur) => {
        this.currentUserSubject.next(user); // Mettre à jour le BehaviorSubject
        this.isAuthenticatedSubject.next(true);
      }),
      catchError((error) => {
        console.error('Erreur lors de la récupération des informations de l\'utilisateur', error);
        this.logout();
        this.router.navigate(['/login']);
        return of(null);
      })
    );
  }

  logout(): Observable<void> {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null); // Réinitialiser également le BehaviorSubject
    return of(undefined); // Retourne un observable vide avec undefined
  }

  refreshToken(body: { refresh_token: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}refresh`, body);
  }
}
