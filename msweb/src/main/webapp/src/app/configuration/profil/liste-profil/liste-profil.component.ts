import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Profil } from '@models/profil';
import { ProfilService } from '@services/configuration/profil.service';
import { Service } from '@models/service';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { ToastsFailedUpdateComponent } from '@shared/toasts/toasts-failed-update/toasts-failed-update.component';
import {Router} from '@angular/router';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-profil',
  standalone: true,
  imports: [
    SubHeaderComponent,
    ReactiveFormsModule,
    FormsModule,
    ToastSuccessComponent,
    ToastSupprimerComponent,
    ModalSupprimerComponent
  ],
  templateUrl: './liste-profil.component.html',
  styleUrl: './liste-profil.component.scss'
})
export class ListeProfilComponent implements OnInit {

  profils: Profil[] = [];
  isLoading = false;
  services: Service[] = [];
  isLoadingService = false;
  selectedProfil: Profil | null = null;
  profilToDelete: Profil | null = null;
  nomProfil = '';
  currentUser: Utilisateur | null = null;


  constructor(private profilService: ProfilService,private router: Router,  private authService: AuthServerProvider
              // private serviceService: ServiceServiceService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.getProfils();
    this.getServices();

  }

  getProfils(): void {
    this.isLoading = true;
    this.profilService.lister().subscribe({
      next: data => {
        this.profils = data;
        this.isLoading = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des profils :', err);
        this.isLoading = false;
      }
    });
  }

  getServices(): void {
    // this.isLoadingService = true;
    // this.serviceService.getAll().subscribe({
    //   next: (data) => {
    //     this.services = data;
    //     this.isLoadingService = false;
    //     console.log('Services chargés :', this.services);
    //   },
    //   error: (err) => {
    //     console.error('Erreur lors du chargement des services :', err);
    //     this.isLoadingService = false;
    //   }
    // });
  }
  onSelectProfil(profil: Profil): void {
    this.selectedProfil = profil;
    this.nomProfil = profil.nom;
  }


  modifier(): void {
    if (!this.selectedProfil) return;

    const updatedProfil = { ...this.selectedProfil, nom: this.nomProfil };
    this.profilService.modifier(this.selectedProfil.id, updatedProfil).subscribe({
      next: () => {
        this.resetForm();
        this.showSuccessToast();
        this.getProfils();
      },
    });
  }

  openDeleteModal(profil: Profil): void {
    this.profilToDelete = profil;
    setTimeout(() => {
      const modalEl = document.getElementById('deleteModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 0);
  }

  confirmDelete(): void {
    if (!this.profilToDelete) return;

    this.profilService.supprimer(this.profilToDelete.id).subscribe({
      next: () => {
        this.showSuccessToast();
        this.getProfils();
      },
      error: (err) => {
        console.error('Erreur lors de la suppression du profil :', err);
      }
    });
  }

  resetForm(): void {
    this.selectedProfil = null;
    this.nomProfil = '';
  }

  // Toasts
  showDangerToast(): void {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      new bootstrap.Toast(toastEl).show();
    }
  }

  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }


  protected readonly Role = Role;
}
