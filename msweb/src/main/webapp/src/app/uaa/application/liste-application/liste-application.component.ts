import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { Application } from '@models/application';
import { ApplicationService } from '@services/msuaa/application-service.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-application',
  standalone: true,
  templateUrl: './liste-application.component.html',
  styleUrl: './liste-application.component.scss',
  imports: [
    RouterLink,
    FormsModule,
    SubHeaderComponent,
    ToastSuccessComponent,
    ToastSupprimerComponent,
    ModalSupprimerComponent
  ]
})
export class ListeApplicationComponent implements OnInit {
  applications: Application[] = [];
  selectedApplication: Application | null = null;
  message=""

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.loadApplications(); // Charge la liste dès l'affichage du composant
  }

  loadApplications(): void {
    this.applicationService.getAll().subscribe({
      next: (data) => {
        this.applications = data;
      },
      error: (err) => console.error('Erreur lors du chargement des applications', err)
    });
  }

  openEditModal(app: Application): void {
    this.selectedApplication = { ...app }; // Copie pour éviter la modification directe
    const modalEl = document.getElementById('modifFieldModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  updateApplication(): void {
    if (this.selectedApplication) {
      this.applicationService.update(this.selectedApplication.id, this.selectedApplication).subscribe({
        next: () => {
          this.message="Application modifieé avec succès"
          this.loadApplications();
          this.showSuccessToast()
          this.selectedApplication = null;
        },
        error: (err) => console.error('Erreur de mise à jour', err)
      });
    }
  }

  openDeleteModal(app: Application): void {
    this.selectedApplication = app;
    const modalEl = document.getElementById('deleteModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }


  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  deleteApplication(): void {
    if (this.selectedApplication) {
      this.applicationService.delete(this.selectedApplication.id).subscribe({
        next: () => {
          this.message="Application supprimeé avec succès"
          this.showSuccessToast()
          this.loadApplications();
          this.selectedApplication = null;
        },
        error: (err) => console.error('Erreur de suppression', err)
      });
    }
  }
}
