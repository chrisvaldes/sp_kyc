import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import flatpickr from 'flatpickr';

@Component({
  selector: 'kyc-info-card-id',
  imports: [RouterLink],
  templateUrl: './info-card-id.component.html',
  styleUrl: './info-card-id.component.scss'
})
export class InfoCardIdComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    flatpickr("#date", {
      dateFormat: "d/m/Y",
      allowInput: true
    });
  }
}
