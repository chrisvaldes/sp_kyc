import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

import { routes } from './app.routes';
import {HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';


import { provideRouter, withInMemoryScrolling } from '@angular/router';
import {authInterceptor} from '@core/interceptors/auth.interceptor';
import {provideToastr} from 'ngx-toastr';
import {provideAnimations} from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    // Activation du changement de détection de zone avec coalescence des événements
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Configuration des routes avec défilement en mémoire
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      })
    ),
    provideAnimations(),
    provideToastr({
      positionClass: 'toast-top-right',
      timeOut: 3000,
      closeButton: true,
      progressBar: true,
    }),


    // Configuration du client HTTP avec Fetch et intercepteur
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),  // Utilisation du bon intercepteur
  ],
};
