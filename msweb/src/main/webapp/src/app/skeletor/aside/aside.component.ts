import {Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {Utilisateur} from '@core/auth/Utilisateur.model';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';

@Component({
  selector: 'kyc-aside',
  imports: [RouterLink, RouterLinkActive,],
  templateUrl: './aside.component.html',
  standalone: true,
  styleUrl: './aside.component.scss'
})
export class AsideComponent implements OnInit{
  currentUser: Utilisateur | null = null;

  constructor(private router: Router, private authService: AuthServerProvider) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
  }

  isBackOfficeUser(): boolean {
    return this.currentUser?.role === 'BACKOFFICE';
  }
  isAdminUser(): boolean {
    return this.currentUser?.role === 'ADMIN';
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

}
