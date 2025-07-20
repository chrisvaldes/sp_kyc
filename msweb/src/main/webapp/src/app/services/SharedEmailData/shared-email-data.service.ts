import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SharedEmailDataService {
  private readonly storageKey = 'kyc_user_email';
  private emailSubject: BehaviorSubject<string>;

  public email$;

  constructor() {
    const savedEmail = localStorage.getItem(this.storageKey) || '';
    this.emailSubject = new BehaviorSubject<string>(savedEmail);
    this.email$ = this.emailSubject.asObservable();
  }

  setEmail(email: string): void {
    localStorage.setItem(this.storageKey, email);
    this.emailSubject.next(email);
  }

  getEmail(): string {
    return this.emailSubject.getValue();
  }

  clearEmail(): void {
    localStorage.removeItem(this.storageKey);
    this.emailSubject.next('');
  }
}
