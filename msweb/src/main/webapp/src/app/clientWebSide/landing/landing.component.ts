import { AfterViewInit, Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { HeaderComponent } from '../skeletor/header/header.component';
import { FooterComponent } from '../skeletor/footer/footer.component';

@Component({
  selector: 'kyc-landing',
  imports: [RouterOutlet, RouterModule,  HeaderComponent, FooterComponent],
  standalone: true, 
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent  {

}