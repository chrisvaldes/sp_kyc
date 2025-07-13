import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-client-blacklist',
  imports: [],
  templateUrl: './toasts-client-blacklist.component.html',
  styleUrl: './toasts-client-blacklist.component.scss'
})
export class ToastsClientBlacklistComponent {

  @Input() titre : string = "";
  @Input() message : string = "";
}
