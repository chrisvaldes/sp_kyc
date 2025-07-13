import {Component, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { HeaderComponent } from '../../../skeletor/header/header.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import {FormBuilder, FormsModule, Validators} from '@angular/forms';
import {Groupe} from '@models/groupe';
import {GroupeService} from '@services/configuration/groupe.service';
import {Application} from '@models/application';
import {ApplicationService} from '@services/msuaa/application-service.service';
import {Devise} from '@models/devise';
import {ModalSupprimerComponent} from '@shared/modal/modal-supprimer/modal-supprimer.component';
import {Role, Utilisateur} from "@core/auth/Utilisateur.model";
import {AuthServerProvider} from '@core/auth/auth-jwt.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-groupe',
  standalone: true,
  imports: [
    FormsModule,
    SubHeaderComponent,
    ToastSupprimerComponent,
    ToastSuccessComponent,
    ModalSupprimerComponent
  ],
  templateUrl: './liste-groupe.component.html',
  styleUrl: './liste-groupe.component.scss'
})
export class ListeGroupeComponent implements OnInit {
  groupe: Groupe[] = [];
  isLoading = false;
  applications: Application[] = [];
  isLoadingApplication = false;
  groupeSelected!: Groupe;
  selectedGroup: any = null;
  nomGroupe: string | undefined = '';
  form: any;
  currentUser: Utilisateur | null = null;





  constructor(private groupeService: GroupeService,private router: Router,  private authService: AuthServerProvider, private applicationService: ApplicationService,private  fb:FormBuilder) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }

    this.form = this.fb.group({
      nomGroupe: ['', Validators.required],
    })
    }

  ngOnInit():void {
    this.getGroupe();
    this.getApplications();

  }

  getGroupe(): void {
    this.isLoading = true;
    this.groupeService.lister().subscribe({
      next: data  => {
        this.groupe = data
        this.isLoading = false;
      },

      error: err => {
        console.error('Erreur lors de la récupération des groupes :', err);
        this.isLoading = false;
      }
    });
  }

  getApplications(): void {
    this.isLoadingApplication = true;
    this.applicationService.getAll().subscribe({
      next: (data) => {
        this.applications = data;
        console.log(this.applications)
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des applications :', err);
        this.isLoading = false;
      }
    });
  }

  // DEBUT SUPPRESSION
  groupeToDelete: Groupe | null = null;


  openDeleteModal(groupe: Groupe): void {
    this.groupeToDelete = groupe;

    // Attendre que le DOM se mette à jour, puis ouvrir la modale Bootstrap
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
      modal.show();
    }, 0);
  }

  confirmDelete(): void {
    if (!this.groupeToDelete) return;

    this.groupeService.supprimer(this.groupeToDelete.id!).subscribe({
      next: () => {
        this.showSuccessToast();
        this.getGroupe(); // 🔁 Recharge la liste
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }

  //  FIN SUPPRESSION

  onselectgroupe(groupe: Groupe): void {
    this.groupeSelected = groupe;
    this.nomGroupe=this.groupeSelected.nom
    console.log("Groupe sélectionné :", this.groupeSelected);

    this.selectedGroup = this.groupeSelected;
  }


  modifier() {
    if (!this.selectedGroup) return;

    const updated = { ...this.selectedGroup, nom: this.nomGroupe };

    this.groupeService.modifier(this.selectedGroup.id, updated).subscribe(() => {
      this.nomGroupe = '';
      this.resetForm();
      this.getGroupe();
      this.showSuccessToast();
    });
  }

  resetForm(): void {
    this.selectedGroup = null;
    this.nomGroupe = '';
  }

  // display danger toasts
  showFailedUpdateToast() {
    const toastEl = document.getElementById('failedUpdateToasts');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  // display danger toasts
  showDangerToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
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
