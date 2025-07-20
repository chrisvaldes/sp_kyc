import { Routes } from "@angular/router";

export const portailRoutes: Routes = [
    {
        path:  "",
        loadComponent:()=>import("./login/login.component").then(c=>c.LoginComponent)
    },
    {
        path:  "forget-password",
        loadComponent:()=>import("./forgot-password/forgot-password.component").then(c=>c.ForgotPasswordComponent)
    },
    {
        path:  "otp-verification",
        loadComponent:()=>import("./otp-cloud/otp-cloud.component").then(c=>c.OtpCloudComponent)
    },
    {
        path:  "reset-password",
        loadComponent:()=>import("./reset-password/reset-password.component").then(c=>c.ResetPasswordComponent)
  
      },
];