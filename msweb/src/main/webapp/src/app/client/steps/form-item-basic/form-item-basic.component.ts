import {Component, OnInit, OnDestroy, AfterViewInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl, ValidatorFn, AbstractControl } from '@angular/forms'; // Ajout de FormControl, ValidatorFn, AbstractControl
import { Router, RouterLink } from '@angular/router';
import { Subject, Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import {Profil} from '@models/profil';
import {NatureClientProfil} from '@models/natureClientProfil';
import {Service} from '@models/service';
import {ChampDTO, TypeChamp} from '@models/champDTO';
import {FormDataService} from '@services/form-data.service';
import {ProfilService} from '@services/configuration/profil.service';
import {NatureclientService} from '@services/configuration/natureclient.service';
import {ServiceService} from '@services/msuaa/service.service';
import {ChampService} from '@services/msuaa/champ-service.service';
import {CommonModule} from '@angular/common';

// import { NgSelectModule } from '@ng-select/ng-select'; // Plus besoin de NgSelectModule si vous utilisez des <select> natifs
import {FlatpickrDirective} from '../../../directives/flatpickr.directive';
import {Champ} from '@models/champ';
import flatpickr from 'flatpickr';
import {Statut} from '@models/client-dynamic';
import {Natureclient} from '@models/natureclient';


@Component({
  selector: 'kyc-form-item-basic',
  standalone : true,
  imports: [RouterLink, CommonModule,
    ReactiveFormsModule,
    // NgSelectModule, // Supprimez cette ligne si NgSelect n'est plus utilisé
    FlatpickrDirective],
  templateUrl: './form-item-basic.component.html',
  styleUrl: './form-item-basic.component.scss'
})
export class FormItemBasicComponent implements OnInit, OnDestroy  {
  step1Form: FormGroup;
  dynamicFormGroup: FormGroup; // Correction: `dynamicFormGroup` doit être initialisé ici
  private unsubscribe$ = new Subject<void>();

  profils: Profil[] = [];
  natureClients: Natureclient[] = [];
  services: Service[] = [];
  dynamicFields: Champ[] = [];

  isLoadingProfil: boolean = false;
  isLoadingNatureClient: boolean = false;
  isLoadingService: boolean = false;

  TypeChamp = TypeChamp;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService,
    private profilService: ProfilService,
    private natureClientService: NatureclientService,
    private serviceService: ServiceService,
    private ChampService: ChampService, // Changé à ChampService pour consistance
    private toastr: ToastrService
  ) {
    this.step1Form = this.fb.group({
      nom: ['', Validators.required],
      prenom: [''],
      dateNaissance: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
      profil: [null, Validators.required],
      natureClient: [null, Validators.required],
      selectedService: [null, Validators.required],
      statutClient:  Statut.Actif,
      solde: 0,
    });

    this.dynamicFormGroup = this.fb.group({}); // Initialisation du dynamicFormGroup
  }

  ngOnInit(): void {
    this.getProfils();
    this.getNatureClients();
    this.getServices();

    this.formDataService.dynamicFormFields$.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(champs => {
      this.dynamicFields = champs;
      this.buildDynamicFormGroup(champs);
    });

    this.formDataService.currentFormData.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(data => {
      this.step1Form.patchValue({
        nom: data.nom,
        prenom: data.prenom,
        // Assurez-vous que la date de naissance est au format YYYY-MM-DD
        dateNaissance: data.dateNaissance,
        email: data.email,
        telephone: data.telephone,
        profil: data.profil,
        natureClient: data.natureClient,
        selectedService: data.selectedService,
      }, { emitEvent: false });

      if (data.dynamicFields && Object.keys(data.dynamicFields).length > 0 && this.dynamicFields.length > 0) {
        setTimeout(() => {
          this.dynamicFormGroup.patchValue(data.dynamicFields!, { emitEvent: false });
        }, 50);
      }
    });

    this.step1Form.valueChanges.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(values => {
      this.formDataService.updateFormData(values);
    });

    // form-item-basic.component.ts

    this.step1Form.get('selectedService')?.valueChanges.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe((service: Service) => {
      if (service && service.id) {
        this.ChampService.getChampsByServiceId(service.id).pipe(
          takeUntil(this.unsubscribe$)
        ).subscribe({
          next: (champs) => {

            // --- MODIFICATION ICI ---
            // Vérifiez si 'champs' est bien un tableau et n'est pas null/undefined
            if (Array.isArray(champs) && champs.length > 0) {
              this.formDataService.setDynamicFormFields(champs);
            } else {
              // Si champs n'est pas un tableau ou est vide, initialisez avec un tableau vide
              // Cela permet au formulaire de ne pas être bloqué si aucun champ dynamique n'est retourné
              this.formDataService.setDynamicFormFields([]);
            }
            //this.toastr.success(`Champs associés au service "${service.nom}" chargés.`, 'Succès');
          },
          error: (err) => {
            console.error('Erreur lors du chargement des champs dynamiques', err);
            this.toastr.error('Erreur lors du chargement des champs dynamiques.', 'Erreur');
            // En cas d'erreur, assurez-vous que les champs dynamiques sont réinitialisés pour ne pas bloquer le formulaire
            this.formDataService.setDynamicFormFields([]);
          }
        });
      } else {
        // Si le service n'est pas sélectionné, assurez-vous que les champs dynamiques sont vides
        this.formDataService.setDynamicFormFields([]);
      }
    });
    this.dynamicFormGroup.valueChanges.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(values => {
      Object.keys(values).forEach(key => {
        this.formDataService.updateDynamicField(key, values[key]);
      });
    });
  }

  onDynamicFileSelected(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.dynamicFormGroup.get(controlName)?.setValue(input.files![0]);
      this.dynamicFormGroup.get(controlName)?.markAsDirty();
      this.dynamicFormGroup.get(controlName)?.updateValueAndValidity();
    } else {
      this.dynamicFormGroup.get(controlName)?.setValue(null);
    }
  }

  getProfils(): void {
    this.isLoadingProfil = true;
    this.profilService.lister().subscribe({
      next: data => {
        this.profils = data;
        this.isLoadingProfil = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des profils :', err);
        this.toastr.error('Erreur lors du chargement des profils.', 'Erreur');
        this.isLoadingProfil = false;
      }
    });
  }

  getNatureClients(): void {
    this.isLoadingNatureClient = true;
    this.natureClientService.listerNatureClients().subscribe({
      next: data => {
        this.natureClients = data;
        this.isLoadingNatureClient = false;
      },
      error: err => {
        console.error('Erreur lors de la récupération des natures de client :', err);
        this.toastr.error('Erreur lors du chargement des types de client.', 'Erreur');
        this.isLoadingNatureClient = false;
      }
    });
  }

  private getServices(): void {
    this.isLoadingService = true;
    this.serviceService.getAll().subscribe({
      next: (data) => {
        this.services = data;
        this.isLoadingService = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des services :', err);
        this.toastr.error('Erreur lors du chargement des services.', 'Erreur');
        this.isLoadingService = false;
      }
    });
  }

  buildDynamicFormGroup(champs: ChampDTO[]): void {
    // Supprime les contrôles existants pour éviter les duplicatas lors des mises à jour des champs dynamiques
    Object.keys(this.dynamicFormGroup.controls).forEach(key => {
      this.dynamicFormGroup.removeControl(key);
    });

    const currentDynamicData = this.formDataService.getFormData().dynamicFields || {};

    champs.forEach(champ => {
      let validators: ValidatorFn[] = []; // Utilise ValidatorFn

      // Ajoutez des validateurs requis si nécessaire
      // Par exemple, si champ.nom est marqué comme requis dans le backend ou l'interface
      // if (champ.nom_est_requis_par_le_backend) { validators.push(Validators.required); }


      let initialValue: any = currentDynamicData[champ.nom] !== undefined ? currentDynamicData[champ.nom] : null; // Mettre null par défaut

      // Gestion des valeurs initiales spécifiques au type
      if (champ.type === TypeChamp.STRING) {
        initialValue = initialValue || ''; // Chaîne vide si null
      } else if (champ.type === TypeChamp.FLOAT) {
        initialValue = initialValue === null ? null : Number(initialValue); // Assurez-vous que c'est un nombre ou null
      } else if (champ.type === TypeChamp.BOOLEAN) {
        // Pour les boutons radio, il est préférable d'initialiser à null si aucune sélection par défaut
        // Ou à true/false si vous voulez une valeur présélectionnée.
        initialValue = initialValue === null ? null : Boolean(initialValue);
        // Si vous voulez que la sélection d'un radio soit obligatoire:
        // validators.push(Validators.required);
      } else if (champ.type === TypeChamp.ENUMERATION) {
        // Assurez-vous que la valeur initiale est un type compatible avec votre option ngValue
        // Si vos options sont des strings, initialValue devrait être une string.
        initialValue = initialValue || null;
      } else if (champ.type === TypeChamp.DATE) {
        // Assurez-vous que la valeur initiale est au format YYYY-MM-DD pour les inputs de type date
        initialValue = initialValue || '';
      }


      this.dynamicFormGroup.addControl(champ.nom, this.fb.control(initialValue, validators));
    });

    this.dynamicFormGroup.updateValueAndValidity();
  }

  nextStep(): void {
    if (this.step1Form.invalid) {
      this.step1Form.markAllAsTouched();
      this.toastr.error('Veuillez remplir tous les champs obligatoires de l\'étape 1.', 'Validation échouée');
      return;
    }

    if (this.dynamicFields.length > 0 && this.dynamicFormGroup.invalid) {
      this.dynamicFormGroup.markAllAsTouched();
      this.toastr.error('Veuillez remplir tous les champs dynamiques obligatoires.', 'Validation échouée');
      return;
    }

    this.router.navigate(['/kyc/admin/nouveau-client/step-2']);
  }

  // CORRECTION MAJEURE ICI : Extraire la valeur de l'événement
  onDateChange(event: Event, controlName: string): void {
    const inputElement = event.target as HTMLInputElement;
    const selectedDate = inputElement.value; // Ceci obtient la valeur de la date au format "YYYY-MM-DD"
    console.log(`Date sélectionnée pour ${controlName}: ${selectedDate}`); // Pour le débogage

    this.step1Form.get(controlName)?.setValue(selectedDate);
    this.step1Form.get(controlName)?.markAsDirty();
    this.step1Form.get(controlName)?.updateValueAndValidity();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  public isInvalid(controlName: string, formGroup: FormGroup = this.step1Form): boolean | undefined {
    const control = formGroup.get(controlName);
    return control?.invalid && (control?.dirty || control?.touched);
  }


  isDynamicInvalid(controlName: string): boolean | undefined {
    const control = this.dynamicFormGroup.get(controlName);
    return control?.invalid && (control?.dirty || control?.touched);
  }

  customSearchFn(term: string, item: any) {
    term = term.toLowerCase();
    // Assurez-vous que 'item' a une propriété 'nom' avant d'essayer de l'inclure
    return item && item.nom && item.nom.toLowerCase().includes(term);
  }


  protected readonly Statut = Statut;
}
