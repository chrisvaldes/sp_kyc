import { AfterViewInit, Component } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { RouterOutlet } from '@angular/router';
import { AsideComponent } from '../aside/aside.component';
import {HeaderComponent} from '../header/header.component';



@Component({
  selector: 'kyc-main-kyc',
  imports: [RouterOutlet, FooterComponent, AsideComponent,HeaderComponent],
  templateUrl: './main-kyc.component.html',
  standalone: true,
  styleUrl: './main-kyc.component.scss'
})
export class MainKycComponent implements AfterViewInit{

  ngAfterViewInit(): void {
    if ((window as any).initLegacyScripts) {
      (window as any).initLegacyScripts();
    }
  }

}
