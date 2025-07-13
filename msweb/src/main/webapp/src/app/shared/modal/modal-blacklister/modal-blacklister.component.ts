import { Component, Input } from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'kyc-modal-blacklister',
  imports: [],
  templateUrl: './modal-blacklister.component.html',
  standalone: true,
  styleUrl: './modal-blacklister.component.scss'
})
export class ModalBlacklisterComponent {

  @Input() titre : string = "";
  @Input() message : string = "";
  @Input() element : string = "";

    // display danger toasts
  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

}
