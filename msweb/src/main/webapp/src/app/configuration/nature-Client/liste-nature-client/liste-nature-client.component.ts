import { Component, OnInit } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import {  NatureclientService } from '@services/configuration/natureclient.service';
import {Service} from '@models/service';
import {FormsModule} from '@angular/forms';
import {Profil} from '@models/profil';
import {ProfilService} from '@services/configuration/profil.service';
import {ServiceService} from '@services/msuaa/service.service';
import {Natureclient} from '@models/natureclient';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';



declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-nature-client',
  standalone: true,
  imports: [
    SubHeaderComponent,
    // ModalSupprimerComponent,
    ToastSuccessComponent,
    ToastSupprimerComponent,
    ModalSupprimerComponent,
    FormsModule,
    RouterLink,

  ],
  templateUrl: './liste-nature-client.component.html',
  styleUrls: ['./liste-nature-client.component.scss']
})
export class ListeNatureClientComponent implements OnInit {

  natureClients: Natureclient[] = [];
  isLoadingNatureClient = false;
  natureClientToDelete: Natureclient | null = null;
  serviceIdSelected: number = 0;
  services: Service[] = [];
  isLoadingService = false;
  profils: Profil[] = [];
  isLoadingProfil= false;
  natureClientSelected!: Natureclient;
  nomNatureClient: string = '';
  currentUser: Utilisateur | null = null;
  selectedNatureClient: Natureclient | null = null;

  constructor(private natureClientService: NatureclientService,
              private ServiceServiceService: ServiceService,
              private ProfilService:ProfilService ,private router: Router,  private authService: AuthServerProvider) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.getNatureClients();
    this.getServices();
    this.getProfils
  }

  getProfils(): void {
    // this.isLoadingProfil = true;
    // this.ProfilService.lister().subscribe({
    //   next: data => {
    //     this.profils = data;
    //     this.isLoadingProfil = false;
    //   },
    //   error: err => {
    //     console.error('Erreur lors de la récupération des profils :', err);
    //     this.isLoadingProfil = false;
    //   }
    // });
  }


  getNatureClients(): void {
    console.log(this.natureClients)
    this.isLoadingNatureClient = true;
    this.natureClientService.listerNatureClients().subscribe({
      next: data => {
        this.natureClients = data;
        this.isLoadingNatureClient = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des natures de client :', err);
        this.isLoadingNatureClient = false;
      }
    });
  }


  openDeleteModal(natureClient: Natureclient): void {
    this.natureClientToDelete = natureClient;

    // Attendre que le DOM se mette à jour
    setTimeout(() => {
      const modalEl = document.getElementById('deleteModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 0);
  }

  confirmDelete(): void {
    if (!this.natureClientToDelete) return;

    this.natureClientService.supprimer(this.natureClientToDelete.id).subscribe({
      next: () => {
        this.showSuccessToast();
        this.getNatureClients();
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }


  showDangerToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }


  private getServices() {
    // this.isLoadingService = true;
    // this.ServiceServiceService.getAll().subscribe({
    //   next: (data) => {
    //     this.services = data;
    //     console.log(this.services)
    //     this.isLoadingNatureClient = false;
    //   },
    //   error: (err) => {
    //     console.error('Erreur lors du chargement des services :', err);
    //     this.isLoadingNatureClient = false;
    //   }
    // });
  }

  onSelectNatureClient(natureClient: Natureclient): void {
    this.natureClientSelected = natureClient;
    this.nomNatureClient = this.natureClientSelected.nom;
    console.log("Natureclient sélectionnée :", this.natureClientSelected);

    this.selectedNatureClient = this.natureClientSelected;
  }

  modifier(): void {
    if (!this.selectedNatureClient) return;

    const updatedNatureClient: Natureclient = {
      ...this.selectedNatureClient,
      nom: this.nomNatureClient,
    };

    this.natureClientService.modifier(this.selectedNatureClient.id, updatedNatureClient).subscribe(() => {
      this.resetNatureClientForm();
      this.getNatureClients();
      this.showSuccessToast();
      console.log(this.natureClientSelected)
    });
  }

  resetNatureClientForm(): void {
    this.selectedNatureClient = null;
    this.nomNatureClient = '';
    this.serviceIdSelected = 0;
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  protected readonly Role = Role;
}
