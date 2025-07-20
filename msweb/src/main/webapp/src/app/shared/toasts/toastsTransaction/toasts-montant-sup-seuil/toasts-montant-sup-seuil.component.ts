import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-montant-sup-seuil',
  imports: [],
  templateUrl: './toasts-montant-sup-seuil.component.html',
  styleUrl: './toasts-montant-sup-seuil.component.scss'
})
export class ToastsMontantSupSeuilComponent {

  @Input() titre : string = "";
  @Input() message : string = "";
}
