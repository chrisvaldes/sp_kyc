import {Component, EventEmitter, Input, Output} from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'kyc-modal-supprimer',
  imports: [],
  templateUrl: './modal-supprimer.component.html',
  standalone: true,
  styleUrl: './modal-supprimer.component.scss'
})
export class ModalSupprimerComponent {

  @Input() titre : string = "";
  @Input() message : string = "";
  @Input() element : string = "";
  @Output() confirmerSuppression = new EventEmitter<void>();

  onConfirmer() {
    this.confirmerSuppression.emit();
  }

    // display danger toasts
    showDangerToast() {
      const toastEl = document.getElementById('dangerToast');
      if (toastEl) {
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
      }
    }



}
