import {Component, OnInit, ViewChild} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { ProfilService } from '@services/configuration/profil.service';
import { Profil } from '@models/profil';
import { Service } from '@models/service';
import {ToastComponent} from '@shared/toasts/toast/toast.component';
import {NgClass} from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouveau-profil',
  standalone: true,
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent, FormsModule, ReactiveFormsModule, NgClass, ToastComponent],
  templateUrl: './nouveau-profil.component.html',
  styleUrls: ['./nouveau-profil.component.scss']
})
export class NouveauProfilComponent implements OnInit {

  @ViewChild('timeOutToast', { static: true }) timeOutToast!: ToastComponent;
  @ViewChild('erreurCreationToast', { static: true }) erreurCreationToast!: ToastComponent;

  form!: FormGroup;

  profils: Profil[] = [];
  isLoadingProfil = false;

  nouveauProfil: { nom: string; description: string; niveau: number} = {
    nom: '',
    description: '',
    niveau: 0,
  };

  profil: { nom: string; description: string; niveau: number } = {
    nom: '',
    description: '',
    niveau: 0,
  };

  services: Service[] = [];
  isLoadingServices = false;

  constructor(
    private profilService: ProfilService,
    private router: Router,
    private fb: FormBuilder

  ) {}

  ngOnInit(): void {
    this.getServices();
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(50)]],
      description: ['', [Validators.required, Validators.maxLength(50)]],
      niveau: ['', [Validators.required, Validators.maxLength(50)]],
    });
  }

  markAllFieldsAsTouched(): void {
    this.form.markAllAsTouched();
  }

  creer(): void {
    this.isLoadingProfil = true;

    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      this.erreurCreationToast.show();
      this.isLoadingProfil = false;
      return;
    }

    const formValue = this.form.value;

    // Création de l'objet profil à envoyer
    const newProfil = {
      nom: formValue.nom,
      description: formValue.description,
      niveau: Number(formValue.niveau),
    };

    this.profilService.creer(newProfil).subscribe({
      next: (createdProfil) => {
        this.form.reset(); // Réinitialise le formulaire après création
        this.isLoadingProfil = false;
        this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-profils']);
        }, 2000);

      },
      error: (err) => {
        console.error('Erreur lors de la création du profil :', err);
        this.isLoadingProfil = false;
      }
    });
  }


  getServices(): void {
    // this.isLoadingServices = true;
    // this.serviceService.getAll().subscribe({
    //   next: (data) => {
    //     this.services = data;
    //     this.isLoadingServices = false;
    //     console.log('Services chargés :', this.services);
    //   },
    //   error: (err) => {
    //     console.error('Erreur lors du chargement des services :', err);
    //     this.isLoadingServices = false;
    //   }
    // });
  }

  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }



}
