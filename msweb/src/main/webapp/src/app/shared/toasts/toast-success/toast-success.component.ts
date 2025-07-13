import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toast-success',
  imports: [],
  templateUrl: './toast-success.component.html',
  standalone: true,
  styleUrl: './toast-success.component.scss'
})
export class ToastSuccessComponent {

  @Input() titre : string = "";
  @Input() message : string = "";


}
