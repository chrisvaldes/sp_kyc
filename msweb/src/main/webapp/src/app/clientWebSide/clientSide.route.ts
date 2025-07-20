import { Routes } from "@angular/router";
import { AuthGuard } from "app/guard/auth-guard.guard";

export const clientRoutes: Routes = [
    {
        path: "client",
        loadComponent: () => import("./landing/landing.component").then(c => c.LandingComponent),
        canActivate: [AuthGuard],
        data: { roles: ['ADMIN', 'BACKOFFICE'] },
        children: [
            {
                path: "",
                loadComponent: () => import("./default-body/default-body.component").then(c => c.DefaultBodyComponent),
            },
            {
                path: "choix-devenir-client",
                loadComponent: () => import("./components/choix-devenir-client/choix-devenir-client.component").then(c => c.ChoixDevenirClientComponent),
            },
            {
                path: "email-verification",
                loadComponent: () => import("./components/email-interface-client/email-interface-client.component").then(c => c.EmailInterfaceClientComponent),
            },
 
            {
                path: "devenir-client-particulier",
                loadComponent: () => import("./components/devenir-client-particulier/devenir-client-particulier.component").then(c => c.DevenirClientParticulierComponent),
            },
            {
                path: "devenir-client-entreprise",
                loadComponent: () => import("./components/devenir-client-entreprise/devenir-client-entreprise.component").then(c => c.DevenirClientEntrepriseComponent),
            },
            {
                path: "form-step",
                loadComponent: () => import("./steps/form-step/form-step.component").then(c => c.FormStepComponent),
                children: [
                    {
                        path: "step-1",
                        loadComponent: () => import('./steps/form-item-basic/form-item-basic.component').then(c => c.FormItemBasicComponent)
                    },
                    {
                        path: "step-2",
                        loadComponent: () => import('./steps/choice-card-type/choice-card-type.component').then(c => c.ChoiceCardTypeComponent)
                    },
                    {
                        path: "step-3",
                        loadComponent: () => import('./steps/info-card-id/info-card-id.component').then(c => c.InfoCardIdComponent)
                    },
                    {
                        path: "step-4",
                        loadComponent: () => import('./steps/form-item-photo/form-item-photo.component').then(c => c.FormItemPhotoComponent)
                    }
                ]
            },
        ]
    },

];