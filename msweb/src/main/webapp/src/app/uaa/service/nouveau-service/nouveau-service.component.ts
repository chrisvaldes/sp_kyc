import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import { Router, RouterLink } from '@angular/router'; // Import Router for navigation
import { FormsModule } from '@angular/forms';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
// Import ToastSupprimerComponent if you intend to use it for errors,
// but ngx-toastr is generally preferred for error toasts directly.
// import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { ServiceService } from '@services/msuaa/service.service';
import { ApplicationService } from '@services/msuaa/application-service.service'; // Import ApplicationService
import { ToastrService } from 'ngx-toastr';
import { Service } from '@models/service';
import { Application } from '@models/application';
import {ChampDTO, TypeChamp} from '@models/champDTO';
import {ChampService} from '@services/msuaa/champ-service.service'; // Import Application model

declare var bootstrap: any; // For Bootstrap JavaScript modals/toasts

@Component({
  selector: 'kyc-nouveau-service',
  standalone: true,
  templateUrl: './nouveau-service.component.html',
  styleUrl: './nouveau-service.component.scss',
  imports: [
    RouterLink,
    FormsModule,
    SubHeaderComponent,
    ToastSuccessComponent,
    // ToastSupprimerComponent, // Uncomment if you use it for errors instead of ngx-toastr
  ]
})
export class NouveauServiceComponent implements OnInit {

  service: Service = new Service(); // Instance du service à créer
  applications: Application[] = []; // Liste des applications disponibles
  selectedApplicationId?: number; // ID de l'application sélectionnée dans le dropdown
  message: string = ''; // Message pour les toasts personnalisés

  newChamp: ChampDTO = new ChampDTO();
  typeChamp = TypeChamp; // Pour pouvoir utiliser l'enum dans le template
  services: Service[] = [];
  selectedService: Service | null = null; // **MODIFIÉ : Maintenant de type Service | null**
  enumerationValues: string[] = [''];
  booleanValues: string[] = ['', ''];


  fieldTypes = Object.values(TypeChamp);

  constructor(
    private serviceService: ServiceService,
    private applicationService: ApplicationService,
    private toastr: ToastrService,
    private router: Router,
    private champService: ChampService,

  ) {}

  ngOnInit(): void {
    this.loadApplications(); // Charge les applications au démarrage du composant
    this.loadServices();
    this.newChamp.type = TypeChamp.STRING;
  }

  loadApplications(): void {
    this.applicationService.getAll().subscribe({
      next: (data) => {
        this.applications = data;
        // Optionnel: Pré-sélectionner la première application si la liste n'est pas vide
        if (this.applications.length > 0) {
          this.selectedApplicationId = this.applications[0].id;
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des applications', err);
        this.toastr.error('Impossible de charger la liste des applications.', 'Erreur');
      }
    });
  }

  createService(): void {
    // Validation du nom du service
    if (!this.service.nom || this.service.nom.trim() === '') {
      this.toastr.error('Le nom du service est requis.', 'Erreur de validation');
      return;
    }

    // Validation de l'application sélectionnée
    if (!this.selectedApplicationId) {
      this.toastr.error('Veuillez sélectionner une application.', 'Erreur de validation');
      return;
    }

    // Assigner l'application au service avant de l'envoyer
    this.service.application = new Application(this.selectedApplicationId);

    this.serviceService.create(this.service).subscribe({
      next: () => {
        this.message = `Service "${this.service.nom}" créé avec succès !!!`;
        this.showSuccessToast(); // Affiche le toast de succès personnalisé
         // Afficher le toast de succès

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['/kyc/admin/liste-services']);
          }, 2000);           // Navigue vers la liste des services
      },
      error: (error) => {
        let errorMsg = 'Erreur lors de la création du service.';
        if (error?.error?.message) {
          errorMsg = error.error.message; // Tente de récupérer un message d'erreur du backend
        }
        console.error('Erreur création service :', error);
        this.toastr.error(errorMsg, 'Erreur de création'); // Affiche un toast d'erreur ngx-toastr
      }
    });
  }

  // Méthode pour le toast de succès personnalisé (si tu continues à l'utiliser)
  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast'); // ID du toast dans le HTML
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  // Méthode pour le toast "Nouveau champs" (lié au modal, non directement au service principal)
  showSuccessToastNouveauChamps(): void {
    const toastEl = document.getElementById('nouveauChampsToast'); // ID du toast dans le HTML
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
    // Tu pourrais aussi utiliser ngx-toastr ici si tu veux uniformiser
    // this.toastr.success('Nouveau champ enregistré avec succès !', 'Succès');
  }


  loadServices(): void {
    this.serviceService.getAll().subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des services', err);
        this.toastr.error('Erreur lors du chargement des services.', 'Erreur');
      }
    });
  }

  onFieldTypeChange(): void {
    if (this.newChamp.type !== TypeChamp.ENUMERATION) {
      this.enumerationValues = [''];
    }
    if (this.newChamp.type !== TypeChamp.BOOLEAN) {
      this.booleanValues = ['', ''];
    }
    this.newChamp.valeurs = undefined;
  }

  addEnumerationValue(): void {
    this.enumerationValues.push('');
  }

  removeEnumerationValue(index: number): void {
    this.enumerationValues.splice(index, 1);
  }

  isFormValid(): boolean {
    if (!this.newChamp.nom || this.newChamp.nom.trim() === '') {
      return false;
    }
    if (!this.newChamp.type) {
      return false;
    }
    if (!this.selectedService) { // **MODIFIÉ : Vérifie si selectedService est un objet**
      return false;
    }

    if (this.newChamp.type === TypeChamp.ENUMERATION) {
      if (this.enumerationValues.length === 0 || this.enumerationValues.some(val => val.trim() === '')) {
        return false;
      }
    }

    if (this.newChamp.type === TypeChamp.BOOLEAN) {
      if (this.booleanValues[0].trim() === '' || this.booleanValues[1].trim() === '') {
        return false;
      }
    }

    return true;
  }

  saveNewField(): void {
    if (!this.isFormValid()) {
      this.toastr.warning('Veuillez remplir tous les champs obligatoires.', 'Formulaire incomplet');
      return;
    }

    // **MODIFIÉ : Assigner directement l'objet Service sélectionné**
    this.newChamp.serviceId = this.selectedService!;

    if (this.newChamp.type === TypeChamp.ENUMERATION) {
      this.newChamp.valeurs = this.enumerationValues.filter(val => val.trim() !== '');
    } else if (this.newChamp.type === TypeChamp.BOOLEAN) {
      this.newChamp.valeurs = this.booleanValues.filter(val => val.trim() !== '');
    } else {
      this.newChamp.valeurs = undefined;
    }

    this.champService.creerChamp(this.newChamp).subscribe({
      next: (createdChamp) => {
        this.toastr.success('Nouveau champ enregistré avec succès !', 'Succès');
        this.resetForm();
      },
      error: (err :any) => {
        console.error('Erreur lors de la création du champ', err);
        this.toastr.error('Erreur lors de l\'enregistrement du champ.', 'Erreur');
      }
    });
  }

  resetForm(): void {
    this.newChamp = new ChampDTO();
    this.selectedService = null; // **MODIFIÉ : Réinitialise l'objet Service à null**
    this.enumerationValues = [''];
    this.booleanValues = ['', ''];
    this.newChamp.type = TypeChamp.STRING;
  }
}
