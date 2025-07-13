import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import flatpickr from 'flatpickr';

declare var bootstrap: any;

@Component({
  selector: 'kyc-ajouter-client',
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent],
  templateUrl: './ajouter-client.component.html',
  styleUrl: './ajouter-client.component.scss'
})
export class AjouterClientComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    flatpickr("#date", {
      dateFormat: "d/m/Y",
      allowInput: true 
    });
  }

  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

}
