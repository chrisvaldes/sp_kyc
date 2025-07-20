import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-toasts-nouveau-champs',
  imports: [],
  templateUrl: './toasts-nouveau-champs.component.html',
  styleUrl: './toasts-nouveau-champs.component.scss'
})
export class ToastsNouveauChampsComponent {

  @Input() titre : string = "";
  @Input() message : string = "";


}
