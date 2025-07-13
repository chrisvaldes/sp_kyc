import {Component, inject, OnInit} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthServerProvider } from '@core/auth/auth-jwt.service';

import {
  AbstractControl,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Application } from '@models/application';
import { Role, Utilisateur } from '@core/auth/Utilisateur.model';
import { ApplicationService } from '@services/msuaa/application-service.service';
import {ModalSupprimerComponent} from '@shared/modal/modal-supprimer/modal-supprimer.component';
import {ToastrService} from 'ngx-toastr';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouveau-compte-utilisateur',
  templateUrl: './nouveau-compte-utilisateur.component.html',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, RouterLink, ModalSupprimerComponent],
  styleUrls: ['./nouveau-compte-utilisateur.component.scss']
})
export class NouveauCompteUtilisateurComponent implements OnInit {
  private authServerProvider = inject(AuthServerProvider);
  public errorMessage="";
  private toastr = inject(ToastrService);


  applications: Application[] = [];  // Déclaration comme tableau
  form: any;  // Déclaration de la variable du formulaire
  utilisateur: Utilisateur = new Utilisateur(0, '', '', new Date(), '', '',
    '', '', Role.BACKOFFICE, new Application(), 'false');
  app!: Application; // This is likely not needed as you're binding directly to the form

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private applicationService: ApplicationService,
    // private toastr:ToastrService
  ) { }

  ngOnInit(): void {
    // Initialisation du formulaire après la déclaration du FormBuilder
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      dateDeNaissance: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.minLength(8)]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      confirmerMotDePasse: ['', Validators.required],
      adresse: ['', Validators.required],
      application: [null, Validators.required] // Control to hold the selected Application object
    }, { validators: this.passwordsMatchValidator });

    // Appel pour récupérer toutes les applications
    this.getAllApplication();
  }

  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('motDePasse')?.value;
    const confirm = group.get('confirmerMotDePasse')?.value;
    return password === confirm ? null : { mismatch: true };
  }

  onRegister(): void {
    if (this.form.valid) {
      // Création de l'objet Utilisateur à partir des valeurs du formulaire
      this.utilisateur.application = this.form.get('application')?.value;
      this.utilisateur.nom = this.form.get('nom')?.value || '';
      this.utilisateur.prenom = this.form.get('prenom')?.value || '';
      this.utilisateur.dateDeNaissance = this.form.get('dateDeNaissance')?.value || new Date();
      this.utilisateur.email = this.form.get('email')?.value || '';
      this.utilisateur.role = this.form.get('role')?.value || Role.BACKOFFICE;
      this.utilisateur.motDePasse = this.form.get('motDePasse')?.value || '';
      this.utilisateur.telephone = this.form.get('telephone')?.value || '';
      this.utilisateur.adresse = this.form.get('adresse')?.value || '';
      this.utilisateur.isActive = 'false';

      this.authServerProvider.register(this.utilisateur).subscribe(
        (response) => {
          // Réinitialiser le formulaire
          this.form.reset();

          // Afficher le toast de succès
          this.showSuccessToast();

          // Attendre 2 secondes avant de rediriger
          setTimeout(() => {
            this.router.navigate(['kyc/admin/liste-utilisateurs']);
          }, 2000);
        },
        (error: any) => {
          let errorMessage = 'Erreur lors de la création du compte';

          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.status === 400) {
            errorMessage = 'Données invalides';
          } else if (error.status === 404) {
            errorMessage = 'Application introuvable';
          }

          this.toastr.error(errorMessage, 'Erreur');
          console.error('Registration failed:', error);
        }
      );
    } else {
      this.form.markAllAsTouched();
      this.toastr.error('Veuillez corriger les erreurs du formulaire.', 'Formulaire invalide');
      console.log('Formulaire invalide', this.form.value);
    }
  }


  getAllApplication(): void {
    this.applicationService.getAll().subscribe(
      (data: Application[]) => {
        this.applications = data; // Affectation du tableau directement
        console.log("Applications",this.applications)
      },
      (error) => {
        console.error('Error fetching applications:', error);
      }
    );
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
  showDangerToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
