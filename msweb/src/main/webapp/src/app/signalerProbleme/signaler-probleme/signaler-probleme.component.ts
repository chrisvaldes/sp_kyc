import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';

declare var bootstrap: any;

@Component({
  selector: 'kyc-signaler-probleme',
  imports: [SubHeaderComponent, ToastSuccessComponent],
  templateUrl: './signaler-probleme.component.html',
  styleUrl: './signaler-probleme.component.scss'
})
export class SignalerProblemeComponent {

  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
