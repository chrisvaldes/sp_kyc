import { Component } from '@angular/core';

@Component({
  selector: 'kyc-error',
  imports: [],
  templateUrl: './error.component.html',
  standalone: true,
  styleUrl: './error.component.scss'
})
export class ErrorComponent {
  logout() {
    // Faire ta logique de déconnexion ici
    window.location.href = '/'; // recharge complète, donc le script legacy est relu
  }


}
