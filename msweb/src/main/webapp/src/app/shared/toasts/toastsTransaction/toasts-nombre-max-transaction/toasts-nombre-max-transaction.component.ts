import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-nombre-max-transaction',
  imports: [],
  templateUrl: './toasts-nombre-max-transaction.component.html',
  styleUrl: './toasts-nombre-max-transaction.component.scss'
})
export class ToastsNombreMaxTransactionComponent {

  @Input() titre : string = "";
  @Input() message : string = "";
}
