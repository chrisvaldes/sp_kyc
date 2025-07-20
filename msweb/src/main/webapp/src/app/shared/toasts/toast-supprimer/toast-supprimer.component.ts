import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toast-supprimer',
  imports: [],
  templateUrl: './toast-supprimer.component.html',
  standalone: true,
  styleUrl: './toast-supprimer.component.scss'
})
export class ToastSupprimerComponent {

  @Input() titre : string = "";
  @Input() message : string = "";


}
