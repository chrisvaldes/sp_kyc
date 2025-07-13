import { Component, OnInit } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { FormsModule } from '@angular/forms';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { Groupe } from '@models/groupe';
import { Duree } from '@models/duree';
import { Profil } from '@models/profil';
import { ProfilConfigService } from '@services/configuration/profilconfig.service';
import { GroupeService } from '@services/configuration/groupe.service';
import { ProfilService } from '@services/configuration/profil.service';
import { ProfilConfig } from '@models/ProfilConfig';
import { Service } from '@models/service';
import { NatureclientService} from '@services/configuration/natureclient.service';
import {Devise} from '@models/devise';
import {ServiceService} from '@services/msuaa/service.service';
import {Natureclient} from '@models/natureclient';
import {TypeOperationDTO} from '@models/typeOperation';
import {TypeOperationService} from '@services/configuration/type-operation.service';
import {Profilconfigresponsedto} from '@models/profilconfigresponsedto';
import {Utilisateur} from '@core/auth/Utilisateur.model';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-profilconfig',
  standalone: true,
  imports: [
    SubHeaderComponent,
    ToastSuccessComponent,
    FormsModule,
    ModalSupprimerComponent,
  ],
  templateUrl: './profil-conformite.component.html',
  styleUrls: ['./profil-conformite.component.scss']
})
export class ProfilConformiteComponent implements OnInit {

  profilConfigs: Profilconfigresponsedto[] = [];
  profils: Profil[] = [];
  groupes: Groupe[] = [];
  services: Service[] = [];
  natureClients: Natureclient[] =[];
  typeOperations: TypeOperationDTO[] = [];
  dureeOptions: string[] = Object.values(Duree) as string[];
  isLoading = false;
  profilconfigsSelected!: Devise;
  currentUser: Utilisateur | null = null;


  selectedProfilConfig: ProfilConfig | null = null;

  constructor(
    private profilConfigService: ProfilConfigService,
    private profilService: ProfilService,
    private groupeService: GroupeService,
    private serviceService: ServiceService,
    private natureclientService: NatureclientService,
    private typeoperationService: TypeOperationService,
    private authService: AuthServerProvider,
    private router:Router

  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }



    this.getProfilConfigs();
    //this.getProfils();
    //this.getGroupe();
    //this.getServices();
    //this.getNatureclients();
    //this.getTypeoperation();
  }

  getProfilConfigs(): void {
    this.isLoading = true;
    this.profilConfigService.lister().subscribe({
      next: data => {
        this.profilConfigs = data;
        this.isLoading = false;
        console.log("------------------",this.services);
      },
      error: err => {
        console.error('Erreur lors de la récupération des configurations de profil :', err);
        this.isLoading = false;
      }
    });
  }

  getProfils(): void {
    this.profilService.lister().subscribe({
      next: data => this.profils = data,
      error: err => console.error('Erreur lors de la récupération des profils :', err)
    });
  }

  getGroupe(): void {
    this.groupeService.lister().subscribe({
      next: (data) => this.groupes = data,
      error: (err) => console.error('Erreur lors de la récupération des groupes :', err)
    });
  }

  getServices(): void {
    this.serviceService.getAll().subscribe({
      next: data => this.services = data,
      error: err => console.error('Erreur lors du chargement des services :', err)
    });
  }

  getNatureclients(): void {
    this.natureclientService.listerNatureClients().subscribe({
      next: data => this.natureClients = data,
      error: err => console.error('Erreur lors du chargement des naturesclients :', err)
    })
  }

  getTypeoperation(): void {
    this.typeoperationService.getAll().subscribe({
      next: data  => this.typeOperations = data,
      error: err  => console.error('Erreur lors du chargement des TypeOperations:', err)
    })
  }

  // DEBUT SUPPRESSION

  profilConfigsToDelete: Profilconfigresponsedto | null = null;

  openDeleteModal(profilconfig: Profilconfigresponsedto): void {
    // S'assure que l'objet est bien initialisé
    this.profilConfigsToDelete = this.profilConfigsToDelete || {} as Profilconfigresponsedto;

    // Affectation de l'id
    this.profilConfigsToDelete.id = profilconfig.id;

    // Affichage de la modale Bootstrap
    setTimeout(() => {
      const modalElement = document.getElementById('deleteModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    }, 0);
  }


  confirmDelete(): void {
    if (!this.profilConfigsToDelete) return;

    this.profilConfigService.supprimer(this.profilConfigsToDelete.id).subscribe({
      next: () => {
        // this.showDangerToast();
        this.getProfilConfigs();
        this.showSuccessToast();
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }

  //  FIN SUPPRESSION


  onSelectProfilConfig(profilConfig: Profilconfigresponsedto): void {
    // Deep copy pour éviter la modification directe
    this.selectedProfilConfig = JSON.parse(JSON.stringify(profilConfig));
  }

  modifier(): void {
    if (!this.selectedProfilConfig) return;

    const dto = {
      ...this.selectedProfilConfig,
      typeOperationId: this.selectedProfilConfig.typeOperationId,
      serviceId: this.selectedProfilConfig.service?.id ?? 0,
      // supprime ces objets pour ne pas envoyer l'objet complet par erreur
      typeOperation: undefined,
      service: undefined,
    };

    console.log("Modification envoyée :", this.selectedProfilConfig);

    this.profilConfigService.modifier(this.selectedProfilConfig.id, this.selectedProfilConfig).subscribe({
      next: () => {
        this.resetForm();
        this.showSuccessToast();
        this.getProfilConfigs();
      },
      error: err => {
        console.error('Erreur lors de la modification du ProfilConfig :', err);
        this.showDangerToast();
      }
    });
  }


  resetForm(): void {
    this.selectedProfilConfig = null;
  }

  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  showDangerToast(): void {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }



}
