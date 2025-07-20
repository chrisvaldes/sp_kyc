import {
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
  HttpHandler,
  HttpHandlerFn,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import {BehaviorSubject, catchError, Observable, switchMap, take, tap, throwError, of, EMPTY} from 'rxjs';
import { Router } from '@angular/router';
import { AuthServerProvider } from '@core/auth/auth-jwt.service';
import { filter } from 'rxjs/operators';
import {inject, Injectable} from '@angular/core';

export function authInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  authService: AuthServerProvider = inject(AuthServerProvider),
  router: Router = inject(Router)
): Observable<HttpEvent<unknown>> {
  const accessToken = authService.getAccessToken();

  // Exclure les routes /login et /enregistrer de l'interception
  if (req.url.includes('/login') || req.url.includes('/enregistrer')) {
    return next(req); // Passer la requête sans ajouter d'en-tête d'autorisation
  }

  // Si un token est disponible, l'ajouter à la requête
  if (accessToken) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`, // Ajouter l'en-tête Authorization
      },
    });
  }

  // Passer la requête modifiée à la chaîne de traitement
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Si la réponse est une erreur 401, tenter de la rafraîchir
      if (error.status === 401) {
        return handle401Error(req, next, authService, router);
      }
      return throwError(() => error); // Relancer l'erreur si ce n'est pas une erreur 401
    })
  );
}

/**
 * Gère les erreurs 401 (Non autorisé) en tentant de rafraîchir le token d'accès.
 *
 * @param req La requête HTTP qui a échoué avec une erreur 401.
 * @param next Le gestionnaire pour passer la requête à la chaîne d'interception.
 * @param authService Le service d'authentification.
 * @param router Le routeur Angular pour la navigation.
 * @returns Un Observable qui émet l'événement HTTP suivant ou une erreur.
 */
function handle401Error(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn, // Change HttpHandler to HttpHandlerFn
  authService: AuthServerProvider,
  router: Router
): Observable<HttpEvent<unknown>> {
  const refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  let isRefreshing = false;

  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);

    const refreshToken = authService.getRefreshToken();  // Récupérer le refresh token

    if (refreshToken) {
      // Tenter de rafraîchir le token en utilisant le refresh token
      return authService.refreshToken({ refresh_token: refreshToken }).pipe(
        tap((response: any) => {
          isRefreshing = false;
          refreshTokenSubject.next(response.access_token);  // Mettre à jour le sujet avec le nouveau token
          authService.setAccessToken(response.access_token);  // Sauvegarder le nouveau token dans le service
        }),
        switchMap((response: any) => {
          // Rejouer la requête avec le nouveau token
          return next(addToken(req, response.access_token)); // Utilisez next au lieu de next.handle
        }),
        catchError((error) => {
          isRefreshing = false;
          // Déconnexion de l'utilisateur en cas d'échec du rafraîchissement du token
          authService.logout().subscribe(() => {
            router.navigate(['/login']);
          });
          return throwError(() => error);  // Relancer l'erreur si le rafraîchissement du token échoue
        })
      );
    } else {
      // Si aucun refresh token n'est disponible, déconnecter l'utilisateur
      isRefreshing = false;
      authService.logout().subscribe(() => {
        router.navigate(['/login']);
      });
      return EMPTY;  // Retourner un observable vide
    }
  } else {
    // Si une autre tentative de rafraîchissement est en cours, attendre qu'elle soit terminée
    return refreshTokenSubject.pipe(
      filter((token) => token != null),
      take(1), // Ne passer qu'une seule fois le token après sa mise à jour
      switchMap((token) => next(addToken(req, token)))  // Utilisez next au lieu de next.handle
    );
  }
}

/**
 * Ajoute le jeton d'autorisation à l'en-tête de la requête HTTP.
 *
 * @param req La requête HTTP à modifier.
 * @param token Le jeton d'autorisation à ajouter.
 * @returns Une nouvelle requête HTTP avec l'en-tête Authorization ajouté.
 */
function addToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`, // Ajouter l'en-tête Authorization avec le nouveau token
    },
  });
}
