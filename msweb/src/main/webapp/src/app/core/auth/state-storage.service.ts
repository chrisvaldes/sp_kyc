import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StateStorageService {
  private previousUrlKey = 'previousUrl';
  private authenticationKey = 'jhi-authenticationToken'; // user token
  private localeKey = 'locale';
  private localeOTP= 'localeOTP';
  private localSession='sp-session-sgea';
  private localSPLog="sp-log"

  storeUrl(url: string): void {
    sessionStorage.setItem(this.previousUrlKey, JSON.stringify(url));
  }

  getUrl(): string | null {
    const previousUrl = sessionStorage.getItem(this.previousUrlKey);
    return previousUrl ? (JSON.parse(previousUrl) as string | null) : previousUrl;
  }

  clearUrl(): void {
    sessionStorage.removeItem(this.previousUrlKey);
  }

  storeAuthenticationToken(authenticationToken: string, rememberMe: boolean): void {
    authenticationToken = JSON.stringify(authenticationToken);
    this.clearAuthenticationToken();
    if (rememberMe) {
      localStorage.setItem(this.authenticationKey, authenticationToken);
    } else {
      sessionStorage.setItem(this.authenticationKey, authenticationToken);
    }
  }

  getAuthenticationToken(): string | null {
    const authenticationToken = localStorage.getItem(this.authenticationKey) ?? sessionStorage.getItem(this.authenticationKey);
    return authenticationToken ? (JSON.parse(authenticationToken) as string | null) : authenticationToken;
  }

  clearAuthenticationToken(): void {
    sessionStorage.removeItem(this.authenticationKey);
    localStorage.removeItem(this.authenticationKey);
    this.clearOTP();
  }

  storeLocale(locale: string): void {
    sessionStorage.setItem(this.localeKey, locale);
  }

  storeSession(locale: string): void {
    sessionStorage.setItem(this.localSession, locale);
  }
  getSession(): string | null {
    return sessionStorage.getItem(this.localSession);
  }
  storeLog(locale: string): void {
    sessionStorage.setItem(this.localSPLog, locale);
  }

  getLog(): string | null {
    return sessionStorage.getItem(this.localSPLog);
  }

  storeOTP(locale: any): void {
    sessionStorage.setItem(this.localeOTP, JSON.stringify(locale));
  }
  getOTP(): string {
    return sessionStorage.getItem(this.localeOTP)!;
  }
  clearOTP(): void {
    sessionStorage.removeItem(this.localeOTP);
  }

  getLocale(): string | null {
    return sessionStorage.getItem(this.localeKey);
  }

  clearLocale(): void {
    sessionStorage.removeItem(this.localeKey);
  }

  clearAll():void{
    sessionStorage.clear();
  }
}
