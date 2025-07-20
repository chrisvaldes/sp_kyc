import { Component, OnInit, ViewChild } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ProfilConfig } from '@models/ProfilConfig';
import { Groupe } from '@models/groupe';
import { Duree } from '@models/duree';
import { Profil } from '@models/profil';
import { Service } from '@models/service';
import { ProfilConfigService } from '@services/configuration/profilconfig.service';
import { GroupeService } from '@services/configuration/groupe.service';
import { ProfilService } from '@services/configuration/profil.service';
import { NgClass } from '@angular/common';
import { NatureclientService} from '@services/configuration/natureclient.service';
import {ToastSupprimerComponent} from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import {ServiceService} from '@services/msuaa/service.service';
import {Natureclient} from '@models/natureclient';
import {TypeOperationDTO} from '@models/typeOperation';
import {TypeOperationService} from '@services/configuration/type-operation.service';
import {Profilconfigresponsedto} from '@models/profilconfigresponsedto';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-profilconfig',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    SubHeaderComponent,
    // ToastSuccessComponent,
    RouterLink,
    NgClass,
    ToastComponent,
    ToastSupprimerComponent
  ],
  templateUrl: './configurer-profil-conformite.component.html',
  styleUrls: ['./configurer-profil-conformite.component.scss']
})
export class ConfigurerProfilConformiteComponent implements OnInit {

  @ViewChild('timeOutToast', { static: true }) timeOutToast!: ToastComponent;
  @ViewChild('erreurCreationToast', { static: true }) erreurCreationToast!: ToastComponent;

  form!: FormGroup;

  profilConfigs: Profilconfigresponsedto[] = [];
  profils: Profil[] = [];
  groupes: Groupe[] = [];
  services: Service[] = [];
  natureClients: Natureclient[] = [];
  typeOperations: TypeOperationDTO[] = [];
  dureeOptions: string[] = Object.values(Duree) as string[];
  isLoadingService = false;
  isLoading = false;

  constructor(
    private profilConfigService: ProfilConfigService,
    private natureclientService: NatureclientService,
    private profilService: ProfilService,
    private groupeService: GroupeService,
    private serviceService: ServiceService,
    private typeoperationService: TypeOperationService,
    private fb: FormBuilder,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getProfilConfigs();
    this.getProfils();
    this.getGroupe();
    this.getServices();
    this.getNatureclients();
    this.getTypeoperation();
  }

  initForm(): void {
    this.form = this.fb.group({
      profil: [null, Validators.required],
      groupe: [null, Validators.required],
      natureClient: [null, Validators.required],
      duree: [null, Validators.required],
      typeOperationId: [null , Validators.required],
      nbrMaxOperation: ['', [Validators.required, Validators.maxLength(50)]],
      montantMaxParOperation: ['', [Validators.required, Validators.maxLength(50)]],
      montantMaxCumule: ['', [Validators.required, Validators.maxLength(50)]],
      serviceId: [null, Validators.required]
    });
  }

  markAllFieldsAsTouched(): void {
    Object.values(this.form.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  getProfilConfigs(): void {
    this.isLoading = true;
    this.profilConfigService.lister().subscribe({
      next: data => {
        this.profilConfigs = data;
        this.isLoading = false;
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

  getNatureclients(): void {
    this.natureclientService.listerNatureClients().subscribe({
      next: data => this.natureClients = data,
      error: err => console.error('Erreur lors du chargement des naturesclients :', err)
    });
  }

  getServices(): void {
    this.isLoadingService = true;
    this.serviceService.getAll().subscribe({
      next: data => {
        this.services = data;
        this.isLoadingService = false;
      },
      error: err => {
        console.error('Erreur lors du chargement des services :', err);
        this.isLoadingService = false;
      }
    });
  }

  getTypeoperation(): void {
    this.typeoperationService.getAll().subscribe({
      next: data  => this.typeOperations = data,
      error: err  => console.error('Erreur lors du chargement des TypeOperations:', err)
    })
  }

  creer(): void {
    this.isLoading = true;

    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      this.erreurCreationToast.show();
      this.isLoading = false;
      return;
    }



    const formValue = this.form.value;
    console.log(this.form.value);

    const newProfilConfig = {
      profil: { id: formValue.profil.id },
      groupe: { id: formValue.groupe.id },
      natureClient: { id: formValue.natureClient.id },
      typeOperationId: formValue.typeOperationId?.id ?? formValue.typeOperationId,
      serviceId: formValue.serviceId?.id ?? formValue.serviceId,
      duree: formValue.duree,
      nbrMaxOperation: Number(formValue.nbrMaxOperation),
      montantMaxParOperation: Number(formValue.montantMaxParOperation),
      montantMaxCumule: Number(formValue.montantMaxCumule),
    };


    this.profilConfigService.creer(newProfilConfig).subscribe({
      next: (createdProfilConfig) => {
        this.form.reset();
        this.isLoading = false;
        this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-profils']);
        }, 2000);
      },
      error: (err) => {
        console.error('Erreur lors de la création du ProfilConfig :', err);
        this.isLoading = false;
        this.erreurCreationToast.show();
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
}
