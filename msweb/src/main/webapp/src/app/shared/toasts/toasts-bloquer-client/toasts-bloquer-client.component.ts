import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-bloquer-client',
  imports: [],
  templateUrl: './toasts-bloquer-client.component.html',
  styleUrl: './toasts-bloquer-client.component.scss'
})
export class ToastsBloquerClientComponent {

  @Input() titre : string = "";
  @Input() message : string = "";

}
