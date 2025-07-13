import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-failed-update',
  imports: [],
  templateUrl: './toasts-failed-update.component.html',
  standalone: true,
  styleUrl: './toasts-failed-update.component.scss'
})
export class ToastsFailedUpdateComponent {
    @Input() titre : string = "";
    @Input() message : string = "";

}
