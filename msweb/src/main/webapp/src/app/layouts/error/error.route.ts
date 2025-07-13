import { Routes } from "@angular/router"; 


export const errorRoute : Routes = [
    {
        loadComponent : () => import("../email-send-successfully/email-send-successfully.component").then(c => c.EmailSendSuccessfullyComponent),
        path : "continuer-processus",
    },
    {
        loadComponent : () => import("./error.component").then(c => c.ErrorComponent),
        path : "error",
    },
    {
        loadComponent : () => import("./error.component").then(c => c.ErrorComponent),
        path : "accessdenied",
    },
    {
        loadComponent : () => import("./error.component").then(c => c.ErrorComponent),
        path : "401", 
    },
    { 
        path : "**",
        redirectTo : "/401",
    }
]