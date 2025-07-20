import { Routes } from '@angular/router';
import { errorRoute } from './layouts/error/error.route';
import { portailRoutes } from './portail/portail.routes';
import { clientRoutes } from './clientWebSide/clientSide.route';
import { AuthGuard } from './guard/auth-guard.guard';

export const routes: Routes = [
  ...portailRoutes,
  ...clientRoutes,

  {
    path: 'kyc/admin',
    loadComponent: () => import('./skeletor/main-kyc/main-kyc.component').then((c) => c.MainKycComponent),
    canActivate: [AuthGuard],
    data: { roles: ['ADMIN', 'BACKOFFICE'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/landing/landing.component').then((c) => c.LandingComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'nouvelle-application',
        loadComponent: () => import('./uaa/application/nouvelle-application/nouvelle-application.component').then((c) => c.NouvelleApplicationComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-application',
        loadComponent: () => import('./uaa/application/liste-application/liste-application.component').then((c) => c.ListeApplicationComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-utilisateur',
        loadComponent: () => import('./uaa/utilisateur/nouveau-compte-utilisateur/nouveau-compte-utilisateur.component').then((c) => c.NouveauCompteUtilisateurComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-utilisateurs',
        loadComponent: () => import('./uaa/utilisateur/liste-utilisateur/liste-utilisateur.component').then((c) => c.ListeUtilisateurComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: "nouvelle-transaction",
        loadComponent: () => import("./transaction/creation-transaction/creation-transaction.component").then(c => c.CreationTransactionComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      // {
      //   path: "detail-transaction",
      //   loadComponent: () => import("./transaction/detail-transaction/detail-transaction.component").then(c => c.DetailTransactionComponent),
      //   canActivate: [AuthGuard],
      //   data: { roles: ['ADMIN', 'BACKOFFICE'] }
      // },
      {
        path: "liste-transaction",
        loadComponent: () => import("./transaction/liste-transaction/liste-transaction.component").then(c => c.ListeTransactionComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },

      {
        path: 'notifications',
        loadComponent: () => import('./notification/notification/notification.component').then((c) => c.NotificationComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-service',
        loadComponent: () => import('./uaa/service/nouveau-service/nouveau-service.component').then((c) => c.NouveauServiceComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-services',
        loadComponent: () => import('./uaa/service/liste-services/liste-services.component').then((c) => c.ListeServicesComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-groupe',
        loadComponent: () => import('./configuration/groupe/nouveau-groupe/nouveau-groupe.component').then((c) => c.NouveauGroupeComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-groupes',
        loadComponent: () => import('./configuration/groupe/liste-groupe/liste-groupe.component').then((c) => c.ListeGroupeComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-profil',
        loadComponent: () => import('./configuration/profil/nouveau-profil/nouveau-profil.component').then((c) => c.NouveauProfilComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'liste-profils',
        loadComponent: () => import('./configuration/profil/liste-profil/liste-profil.component').then((c) => c.ListeProfilComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouvelle-nature-client',
        loadComponent: () => import('./configuration/nature-Client/nouvelle-nature-client/nouvelle-nature-client.component').then((c) => c.NouvelleNatureClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'liste-nature-client',
        loadComponent: () => import('./configuration/nature-Client/liste-nature-client/liste-nature-client.component').then((c) => c.ListeNatureClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-pays',
        loadComponent: () => import('./configuration/pays/nouveau-pays/nouveau-pays.component').then((c) => c.NouveauPaysComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-pays',
        loadComponent: () => import('./configuration/pays/liste-pays/liste-pays.component').then((c) => c.ListePaysComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouvelle-devise',
        loadComponent: () => import('./configuration/devise/nouvelle-devise/nouvelle-devise.component').then((c) => c.NouvelleDeviseComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'liste-devises',
        loadComponent: () => import('./configuration/devise/liste-devise/liste-devise.component').then((c) => c.ListeDeviseComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-type-operation',
        loadComponent: () => import('./configuration/typeOperation/nouveau-type-operation/nouveau-type-operation.component').then((c) => c.NouveauTypeOperationComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'liste-type-operation',
        loadComponent: () => import('./configuration/typeOperation/liste-type-operation/liste-type-operation.component').then((c) => c.ListeTypeOperationComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'liste-client-blacklist',
        loadComponent: () => import('./blackList/liste-client/liste-client.component').then((c) => c.ListeClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'client-blacklist',
        loadComponent: () => import('./blackList/ajouter-client/ajouter-client.component').then((c) => c.AjouterClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'blacklist-interne',
        loadComponent: () => import('./blackList/blacklist-interne/blacklist-interne.component').then((c) => c.BlacklistInterneComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'bloquer-client',
        loadComponent: () => import('./client/client/bloquer-client/bloquer-client.component').then((c) => c.BloquerClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'debloquer-client',
        loadComponent: () => import('./client/client/debloquer-client/debloquer-client.component').then((c) => c.DebloquerClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'valider-deblocage/:clientId/:typePiece',
        loadComponent: () => import('./client/client/valider-deblocage-client/valider-deblocage-client.component').then((c) => c.ValiderDeblocageClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'profils-conformite',
        loadComponent: () => import('./configuration/profilConfirmite/profil-conformite/profil-conformite.component').then((c) => c.ProfilConformiteComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'configurer-profil',
        loadComponent: () => import('./configuration/profilConfirmite/configurer-profil-conformite/configurer-profil-conformite.component').then((c) => c.ConfigurerProfilConformiteComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'clients-suspect',
        loadComponent: () => import('./traçabilite/rapport/clients-suspect/clients-suspect.component').then((c) => c.ClientsSuspectComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'alertes',
        loadComponent: () => import('./notification/alerte/alerte.component').then((c) => c.AlerteComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'signaler-probleme',
        loadComponent: () => import('./signalerProbleme/signaler-probleme/signaler-probleme.component').then((c) => c.SignalerProblemeComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'liste-probleme-signaler',
        loadComponent: () => import('./signalerProbleme/liste-probleme-signaler/liste-probleme-signaler.component').then((c) => c.ListeProblemeSignalerComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] }
      },
      {
        path: 'nouveau-client',
        loadComponent: () => import('./client/steps/form-step/form-step.component').then((c) => c.FormStepComponent),
        children: [
          {
            path: 'step-1',
            loadComponent: () => import('./client/steps/form-item-basic/form-item-basic.component').then((c) => c.FormItemBasicComponent),
            canActivate: [AuthGuard],
            data: { roles: ['ADMIN', 'BACKOFFICE'] }
          },
          {
            path: 'step-2',
            loadComponent: () => import('./client/steps/choice-card-type/choice-card-type.component').then((c) => c.ChoiceCardTypeComponent),
            canActivate: [AuthGuard],
            data: { roles: ['ADMIN', 'BACKOFFICE'] }
          },
          {
            path: 'step-3',
            loadComponent: () => import('./client/steps/info-card-id/info-card-id.component').then((c) => c.InfoCardIdComponent),
            canActivate: [AuthGuard],
            data: { roles: ['ADMIN', 'BACKOFFICE'] }
          },
          {
            path: 'step-4',
            loadComponent: () => import('./client/steps/form-item-photo/form-item-photo.component').then((c) => c.FormItemPhotoComponent),
            canActivate: [AuthGuard],
            data: { roles: ['ADMIN', 'BACKOFFICE'] }
          }
        ]
      }
    ]
  },

  ...errorRoute
];
