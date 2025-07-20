import { Component, inject, OnInit } from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { Devise } from '@models/devise';
import { Groupe } from '@models/groupe';
import { Pays } from '@models/pays';
import { DeviseService } from '@services/configuration/devise.service';
import { GroupeService } from '@services/configuration/groupe.service';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { ToastsFailedUpdateComponent } from '@shared/toasts/toasts-failed-update/toasts-failed-update.component';
import {PaysService} from '@services/configuration/pays.service';
import {PaysPagination, UtilisateurPagination} from '@core/request/request.model';
import {HttpResponse} from '@angular/common/http';
import {ITEMS_PER_PAGE} from '@config/pagination.constants';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';
import {NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-pays',
  standalone: true,
  imports: [SubHeaderComponent,
    ReactiveFormsModule,
    ToastSuccessComponent,
    ToastSupprimerComponent, ModalSupprimerComponent, FormsModule, NgbPagination,
  ],
  templateUrl: './liste-pays.component.html',
  styleUrl: './liste-pays.component.scss'
})

export class ListePaysComponent implements OnInit {

  filter={fullname:""}
  totalItems=0;
  page=0;

  request?:PaysPagination={page:0,
    size: ITEMS_PER_PAGE,
    sort:["nom,asc"]
  };

  errorMessage: string = '';

  paysList: any[] = [];
  isLoadingPays = false;

  devises: Devise[] = [];
  isLoadingDevises = false;
  groupes: Groupe[] = [];
  isLoadingGroupes = false;
  paysSelected!: Pays;
  nomPays: string = '';
  deviseIdSelected: number = 0;
  groupeIdSelected: number = 0;
  selectedPays: Pays | null = null;
  currentUser: Utilisateur | null = null;


  constructor(
    private paysService: PaysService,
    private deviseService: DeviseService,
    private groupeService: GroupeService,private router: Router,  private authService: AuthServerProvider
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.getPays();
    this.getDevises();
    this.getGroupes();
  }

  getDevises(): void {
    this.isLoadingDevises = true;
    this.deviseService.lister().subscribe({
      next: data => {
        this.devises = data;
        this.isLoadingDevises = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des devises :', err);
        this.isLoadingDevises = false;
      }
    });
  }

  getGroupes(): void {
    this.isLoadingGroupes = true;
    this.groupeService.lister().subscribe({
      next: data  => {
        this.groupes = data
        this.isLoadingGroupes = false;
      },

      error: err => {
        console.error('Erreur lors de la récupération des groupes :', err);
        this.isLoadingGroupes = false;
      }
    });
  }

  getPays(request?: PaysPagination): void {
    this.isLoadingPays = true;
    this.paysService.lister(request).subscribe({
      next: (response: HttpResponse<Pays[]>) => {
        this.isLoadingPays = false;
        const totalCountHeader = response.headers.get('X-Total-Count');
        this.totalItems = totalCountHeader ? Number(totalCountHeader) : 0;
        this.paysList = response.body ?? [];
      },
      error: err => {
        console.error('Erreur lors de la récupération des pays :', err);
        this.errorMessage = 'Erreur lors de la récupération des pays.';
        this.isLoadingPays = false;
      },
      complete: () => {
        this.isLoadingPays = false;
      }
    });
  }

  // DEBUT SUPPRESSION
  paysToDelete: Pays | null = null;

  openDeleteModal(pays: Pays): void {
    this.paysToDelete = pays;

    // Attendre que le DOM se mette à jour, puis ouvrir la modale Bootstrap
    setTimeout(() => {
      const modalEl = document.getElementById('deleteModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 0);
  }

  confirmDelete(): void {
    if (!this.paysToDelete) return;

    this.paysService.supprimer(this.paysToDelete.id).subscribe({
      next: () => {
        this.showSuccessToast();
        this.getPays();
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }

  //  FIN SUPPRESSION

  onselectpays(pays: Pays): void {
    this.paysSelected = pays;
    this.selectedPays = pays;
    this.nomPays = pays.nom;
    this.groupeIdSelected = pays.groupe?.id || 0;
    this.deviseIdSelected = pays.devise?.id || 0;

    console.log("Pays sélectionné :", this.paysSelected);
  }

  modifier() {
    if (!this.selectedPays) return;

    const updated = { ...this.selectedPays,
      nom: this.nomPays,
      groupe: { id: this.groupeIdSelected },
      devise: { id: this.deviseIdSelected },
    };

    this.paysService.modifier(this.selectedPays.id, updated).subscribe(() => {
      this.nomPays = '';
      this.resetForm();
      this.getPays();
      this.showSuccessToast();
      console.log('Méthode modifier() appelée');

    });
  }

  resetForm(): void {
    this.selectedPays = null;
    this.getPays();
  }

  // display danger toasts
  showDangerToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  search(event: any) {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      // Pour les inputs de type texte, search, etc.
      const searchValue = target.value;
      this.request!["nom.contains"]=target.value;
      console.log('Valeur de la recherche :', searchValue);
      // this.request!["nom.contains"] = searchValue; // Ne pas assigner à request directement.
    } else if (target instanceof HTMLSelectElement) {
      // Pour les selects
      const selectedValue = target.value;
    } else {
      // Pour d'autres types d'éléments (à adapter selon ton besoin)
      console.log('Événement non géré :', target);
    }
    // Mettre à jour l'objet de requête correctement.  Mieux vaut avoir un objet `filter` clair.
    this.filter.fullname = (target instanceof HTMLInputElement) ? target.value : '';
    this.getPays(this.request); // Passer l'objet filter.
  }

  loadPages(page :number){
    this.request!.page=Number(page)-1;
    this.getPays(this.request);
  }

  protected readonly Role = Role;
}
