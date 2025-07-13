import {Component, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import {ToastSupprimerComponent} from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import {ToastSuccessComponent} from '@shared/toasts/toast-success/toast-success.component';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';
import {UtilisateurService} from '@core/auth/Utilisateur.services';
import {UtilisateurPagination} from '@core/request/request.model';
import {ITEMS_PER_PAGE} from '@config/pagination.constants';
import {FormsModule} from '@angular/forms';
import {HttpResponse} from '@angular/common/http';
import {NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {DatePipe} from '@angular/common';

declare var bootstrap: any;


@Component({
  selector: 'kyc-liste-utilisateur',
  imports: [RouterLink, SubHeaderComponent, ModalSupprimerComponent, ToastSupprimerComponent, ToastSuccessComponent, FormsModule,NgbPagination,DatePipe,FormsModule],
  templateUrl: './liste-utilisateur.component.html',
  standalone: true,
  styleUrl: './liste-utilisateur.component.scss'
})
export class ListeUtilisateurComponent implements OnInit{
  filter={fullname:"",role:""}
  totalItems=0;
  page=0;

  request?:UtilisateurPagination={page:0,
    size: ITEMS_PER_PAGE,
    sort:["nom,asc"]

  };
  utilisateurs: Utilisateur[] = [];
  loading: boolean = true;
  errorMessage: string = '';
  protected selectedUser:Utilisateur | null = null;
  constructor(private utilisateurService: UtilisateurService) {
    this.chargerUtilisateurs();

  }
  chargerUtilisateurs(request?: UtilisateurPagination): void {
    this.loading = true;
    this.utilisateurService.listerUtilisateur(request).subscribe({
      next: (response: HttpResponse<Utilisateur[]>) => {
        const totalCount = response.headers.get('X-Total-Count');
        this.totalItems = totalCount ? +totalCount : 0;

        this.utilisateurs = response.body ?? [];
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des utilisateurs.';
        console.error('Erreur:', error);
        this.loading = false;
      },
    });
  }


  search(event: any) {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      // Pour les inputs de type texte, search, etc.
      const searchValue = target.value;
      this.request!["nom.contains"]=target.value;
      this.request!["role.equals"]=this.filter.role! as Role
      console.log('Valeur de la recherche :', searchValue);
      // this.request!["nom.contains"] = searchValue; // Ne pas assigner à request directement.
    } else if (target instanceof HTMLSelectElement) {
      // Pour les selects
      const selectedValue = target.value;
      console.log('Valeur sélectionnée :', selectedValue);
      // this.request!["role.equals"] = selectedValue; // Ne pas assigner à request directement.
    } else {
      // Pour d'autres types d'éléments (à adapter selon ton besoin)
      console.log('Événement non géré :', target);
    }

    // Mettre à jour l'objet de requête correctement.  Mieux vaut avoir un objet `filter` clair.
    this.filter.fullname = (target instanceof HTMLInputElement) ? target.value : '';
    this.filter.role = (target instanceof HTMLSelectElement) ? target.value : '';
    this.chargerUtilisateurs(this.request); // Passer l'objet filter.
  }

  openEditModal(user: Utilisateur): void {
    this.selectedUser = { ...user }; // clone l'utilisateur sélectionné
    const modalEl = document.getElementById('editUserModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }


  updateUtilisateur(): void {
    if (this.selectedUser) {
      this.utilisateurService.modifierUtilisateur(this.selectedUser.id, this.selectedUser).subscribe({
        next: (updatedUser) => {
          this.chargerUtilisateurs();
          this.selectedUser = null;
          this.showSuccessToast();
        },
        error: (err) => {
          console.error("Erreur lors de la mise à jour de l'utilisateur", err);
        }
      });
    }
  }

  openDeleteModal(user: Utilisateur): void {
    this.selectedUser = user;
    const modalEl = document.getElementById('deleteModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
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

  deleteUtilisateur(): void {

    console.log(this.selectedUser)
    if (this.selectedUser) {
      this.utilisateurService.desactivate(this.selectedUser.id).subscribe({
        next: () => {
          this.showSuccessToast()
          this.chargerUtilisateurs();
          this.selectedUser = null;
        },
        error: (err) => console.error('Erreur de suppression', err)
      });
    }
  }



  loadPages(page :number){
    this.request!.page=Number(page)-1;
    this.chargerUtilisateurs(this.request);

  }

  ngOnInit(): void {
  }

}
