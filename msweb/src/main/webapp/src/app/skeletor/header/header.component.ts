import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DeviseService } from '@services/configuration/devise.service';
import { ApplicationService } from '@services/msuaa/application-service.service';
import { AuthServerProvider } from '@core/auth/auth-jwt.service';
import { Utilisateur } from '@core/auth/Utilisateur.model';
import { AlerteService } from '@services/msTransaction/alerte.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UtilisateurService } from '@core/auth/Utilisateur.services';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {
  logBuilderStatusWarnings
} from '@angular-devkit/build-angular/src/builders/web-test-runner/builder-status-warnings';
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { NotificationService } from '@services/notification/notification.service';
import { Client } from '@models/client';
import { interval, Subscription } from 'rxjs';
declare var bootstrap: any;

@Component({
  selector: 'kyc-header',
  imports: [RouterLink, ToastSuccessComponent, ReactiveFormsModule, ToastComponent],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.scss'
})


export class HeaderComponent implements OnInit {
  currentUser: Utilisateur | null = null;
  changePasswordForm!: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  @ViewChild('showSuccessToastM', { static: true })
  showSuccessToastM!: ToastComponent;
  nombreAlertes = 0;
  notifications: Client[] = [];
  count: number = 0;
  private notificationSubscription!: Subscription;

  notificationService = inject(NotificationService);

  constructor(private deviseService: DeviseService, private utilisateurService: UtilisateurService
    , private fb: FormBuilder,
    private applicationService: ApplicationService, private router: Router,
    private authService: AuthServerProvider, private alerteService: AlerteService) { }

  ngOnInit(): void {

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.changePasswordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]], // Ajoutez des validations pour le mot de passe
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });

    this.loadNombreAlertes();

    this.loadNotifications();

    this.notificationSubscription = interval(1000).subscribe(() => {
          this.loadNotifications();
          this.loadNombreAlertes();
        });
  }

  ngOnDestroy(): void {
      if (this.notificationSubscription) {
        this.notificationSubscription.unsubscribe();
      }
    }

  loadNombreAlertes() {

    this.alerteService.getNombreAlertesNonLues().subscribe((count) => {
      this.nombreAlertes = count;
    });

    // Charger immédiatement au premier affichage
    this.alerteService.rafraichirNombreAlertesNonLues();
  }

  loadNotifications(): void {
    this.notificationService.getNotifications().subscribe(data => this.notifications = data);
    this.notificationService.getNotificationCount().subscribe(data => this.count = data);
  }


  // Validateur personnalisé pour vérifier que les mots de passe correspondent
  passwordMatchValidator(form: FormGroup) {
    return form.get('newPassword')?.value === form.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit(): void {
    this.errorMessage = ''; // Réinitialiser les messages d'erreur
    this.successMessage = ''; // Réinitialiser les messages de succès

    if (this.changePasswordForm.invalid) {
      this.errorMessage = 'Veuillez corriger les erreurs dans le formulaire.';
      return;
    }

    if (!this.currentUser || !this.currentUser.id) {
      this.errorMessage = 'Impossible de trouver les informations de l\'utilisateur actuel.';
      return;
    }

    const newPassword = this.changePasswordForm.get('newPassword')?.value;
    const confirmPassword = this.changePasswordForm.get('confirmPassword')?.value;

    if (newPassword !== confirmPassword) {
      this.errorMessage = 'Les nouveaux mots de passe ne correspondent pas.';
      return;
    }

    // Créez une copie de l'utilisateur actuel et mettez à jour le mot de passe
    const updatedUser: Utilisateur = { ...this.currentUser };
    updatedUser.motDePasse = newPassword;
    this.utilisateurService.modifierUtilisateur(this.currentUser.id, updatedUser).subscribe({
      next: (response) => {
        this.showSuccessToastM.show();
        this.dismissProfileModal()
        this.changePasswordForm.reset();
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
        this.logout()
      },
      error: (error) => {
        console.error('Erreur lors de la modification du mot de passe:', error);
        this.errorMessage = 'Une erreur est survenue lors de la modification de votre mot de passe. Veuillez réessayer.';
        // Gérer les erreurs spécifiques de l'API ici (ex: ancien mot de passe incorrect)
        if (error.status === 400 && error.error && error.error.message) {
          this.errorMessage = error.error.message;
        }
      }
    });
  }
  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  dismissProfileModal(): void {
    const modalElement = document.getElementById('profileModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);

      // 4. Appeler la méthode hide() pour masquer le modal
      modal.hide();
    } else {
      console.warn("L'élément modal avec l'ID 'profileModal' n'a pas été trouvé.");
    }
  }

  logout(): void {
    // Appel de la méthode logout du service AuthServerProvider
    this.authService.logout().subscribe(() => {
      // Redirection vers la page de connexion après la déconnexion
      this.router.navigate(['/']);
    });
  }


}
