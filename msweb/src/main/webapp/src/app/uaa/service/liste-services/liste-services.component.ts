import { Component, OnInit } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { ServiceService } from '@services/msuaa/service.service';
import { Service } from '@models/service';
import { ToastrService } from 'ngx-toastr';
import {Champ} from '@models/champ';
import {TypeChamp} from '@models/champDTO';
import {ChampService} from '@services/msuaa/champ-service.service';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model'; // Import ToastrService

declare var bootstrap: any;
// No need for 'declare var $ :any;' if using Bootstrap's native JS

@Component({
  selector: 'kyc-liste-service',
  standalone: true,
  templateUrl: './liste-services.component.html',
  styleUrl: './liste-services.component.scss',
  imports: [
    RouterLink,
    FormsModule,
    SubHeaderComponent,
    ToastSuccessComponent,
    ToastSupprimerComponent,
    ModalSupprimerComponent
  ]
})
export class ListeServicesComponent implements OnInit { // Corrected class name as per error message
  services: Service[] = [];
  selectedService: Service | null = null;
  message = "";
  champs: Champ[] = [];
  currentUser: Utilisateur | null = null;

  totalServices: number = 0;
  typeChamp = TypeChamp; // Pour pouvoir utiliser l'enum dans le template

  private editModalInstance: any; // To store Bootstrap modal instance

  constructor(
    private serviceService: ServiceService,
    private champService: ChampService,
    private toastr: ToastrService,private router: Router,  private authService: AuthServerProvider // Inject ToastrService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.loadServices();
  }

  loadServices(): void {
    this.serviceService.getAll().subscribe({
      next: (data) => {
        this.services = data;
        this.totalServices = data.length;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des services', err);
        this.toastr.error('Erreur lors du chargement des services.', 'Erreur'); // Display error toast
      }
    });
  }

  openEditModal(service: Service): void {
    this.selectedService = { ...service };
    const modalEl = document.getElementById('modifFieldModal');
    if (modalEl) {
      this.editModalInstance = new bootstrap.Modal(modalEl); // Store instance
      this.editModalInstance.show();
    }
  }


  selectService(service: Service): void {
    this.selectedService = service;
    if (service.id) {
      this.champService.getChampsByServiceId(service.id).subscribe({
        next: (data: Champ[]) => {
          this.champs = data;
        },
        error: (err) => {
          console.error(`Erreur lors du chargement des champs pour le service ${service.id}`, err);
          this.champs = []; // Réinitialiser les champs en cas d'erreur
        }
      });
    } else {
      this.champs = []; // Réinitialiser les champs si l'ID du service est manquant
    }
  }
  updateService(): void {
    if (this.selectedService && this.selectedService.id) { // Ensure id exists for update
      this.serviceService.update(this.selectedService.id, this.selectedService).subscribe({
        next: () => {
          this.loadServices();
          this.toastr.success("Service modifié avec succès");
          this.editModalInstance?.hide(); // Use the stored instance to hide
          this.selectedService = null;
        },
        error: (err) => {
          console.error('Erreur de mise à jour', err);
          this.toastr.error(`Erreur lors de la modification du service ${this.selectedService?.nom || 'inconnu'}.`, 'Erreur de mise à jour'); // Display error toast
        }
      });
    } else {
      this.toastr.warning('Aucun service sélectionné ou ID manquant pour la mise à jour.', 'Attention');
    }
  }

  openDeleteModal(service: Service): void {
    this.selectedService=service
    const modalEl = document.getElementById('deleteModal'); // This is your delete modal ID
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl); // Create a new instance for delete modal
      modal.show();
    }
  }

  deleteService(): void {
    if (this.selectedService) {
      this.serviceService.delete(this.selectedService.id!).subscribe({
        next: () => {
          this.message="Service supprimé avec succès"
          this.loadServices();
          this.showSuccessToast()
          this.selectedService = null;
        },
        error: (err) => console.error('Erreur de suppression', err)
      });
    }
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  showSupprimerToast() {
    // This toast is handled by kyc-toast-supprimer component
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  protected readonly TypeChamp = TypeChamp;
  protected readonly Role = Role;
}
