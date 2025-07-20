import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthServerProvider } from '@core/auth/auth-jwt.service';
import { map, catchError, of } from 'rxjs';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServerProvider);
  const router = inject(Router);

  // Liste des routes accessibles sans authentification ni rôle
  const publicRoutes = [
    '/api/enregistrer',
    '/api/login',
    '/email/send',
    '/api/mot-de-passe/demander',
    '/api/mot-de-passe/reinitialiser',
    '/swagger-ui/**',
    '/v3/api-docs/**',
    '/login'
  ];

  // Vérifie si la route est publique
  if (publicRoutes.includes(state.url)) {
    return true;
  }

  // On attend la récupération de l'utilisateur (asynchrone)
  return authService.getUserInfo().pipe(
    map(user => {
      if (user) {
        // Vérifie le rôle de l'utilisateur si nécessaire
        if (route.data['roles'] && !route.data['roles'].includes(user.role)) {
          router.navigate(['/dashboard']);
          return false;
        }
        return true;
      }
      // Non authentifié
      router.navigate(['/login']);
      return false;
    }),
    catchError(error => {
      // En cas d'erreur (ex: token expiré), redirige vers login
      router.navigate(['/login']);
      return of(false);
    })
  );
};
