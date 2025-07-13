import {Component, OnInit, ViewChild} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import {DeviseService} from '@services/configuration/devise.service';
import {Devise} from '@models/devise';
import {of} from 'rxjs';
import {FormsModule} from '@angular/forms';
import {ApplicationService} from '@services/msuaa/application-service.service';
import {Application} from '@models/application';
import {Pays} from '@models/pays';
import {ModalSupprimerComponent} from '@shared/modal/modal-supprimer/modal-supprimer.component';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';
import {ToastComponent} from '@shared/toasts/toast/toast.component';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-devise',
  standalone :true,
  imports: [RouterLink,
    SubHeaderComponent,
    ToastSuccessComponent,
    FormsModule,
    ToastSupprimerComponent, ModalSupprimerComponent, ToastComponent],
  templateUrl: './liste-devise.component.html',
  styleUrl: './liste-devise.component.scss'

})
export class ListeDeviseComponent implements OnInit{

  devises: Devise[] = [];
  isLoading = false;
  deviseToDelete: Devise | null = null;
  applications: Application[] = [];
  isLoadingApplication = false;
  deviseSelected!: Devise;
  nomDevise: string | undefined = '';
  selectedDevise: Devise | null = null;
  currentUser: Utilisateur | null = null;
  @ViewChild('showSuccessToast', { static: true })
  showSuccessToast!: ToastComponent;


  constructor(private deviseService: DeviseService,private router: Router,  private authService: AuthServerProvider
,private applicationService:ApplicationService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
    this.getDevises();
    this.getApplications()
  }

  getDevises(): void {
    this.isLoading = true;
    this.deviseService.lister().subscribe({
      next: data => {
        this.devises = data.map((d: any) => ({
          id: d.id,
          code: d.code,
          nom: d.nom,
          applicationId: d.applicationId
        }));

        this.isLoading = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des devises :', err);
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
  openDeleteModal(devise: Devise): void {
    this.deviseToDelete = devise;

    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
      modal.show();
    }, 0);
  }

  confirmDelete(): void {
    if (!this.deviseToDelete) return;

    this.deviseService.supprimer(this.deviseToDelete.id).subscribe({
      next: () => {
        // this.showDangerToast();
        this.getDevises();
        this.showSuccessToast.show();
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }

  //  FIN SUPPRESSION

  onSelectDevise(devise: Devise): void {
    this.deviseSelected = devise;
    this.nomDevise = this.deviseSelected.nom;
    console.log("Devise sélectionnée :", this.deviseSelected);

    this.selectedDevise = this.deviseSelected;
  }

  modifier(): void {
    if (!this.selectedDevise) return;

    const updatedDevise = { ...this.selectedDevise, nom: this.nomDevise };

    this.deviseService.modifier(this.selectedDevise.id, updatedDevise).subscribe(() => {
      this.nomDevise = '';
      this.resetDeviseForm();
      this.getDevises();
      //this.showSuccessToast();
      this.showSuccessToast.show();

    });
  }

  resetDeviseForm(): void {
    this.selectedDevise = null;
    this.nomDevise = '';
  }

  // display danger toasts
  showDangerToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }



  protected readonly Role = Role;
}
