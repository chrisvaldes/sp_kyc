import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'kyc-otp-cloud',
  imports: [RouterLink],
  templateUrl: './otp-cloud.component.html',
  styleUrl: './otp-cloud.component.scss'
})
export class OtpCloudComponent  implements AfterViewInit{
  ngAfterViewInit(): void {
    if ((window as any).initLegacyLoginScripts) {
      (window as any).initLegacyLoginScripts();
    } 
  }
}
