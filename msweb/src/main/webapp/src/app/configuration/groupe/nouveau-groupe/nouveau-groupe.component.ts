import {Component, OnInit, ViewChild} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {ApplicationService} from '@services/msuaa/application-service.service';
import {GroupeService} from '@services/configuration/groupe.service';
import {Groupe} from '@models/groupe';
import {Application} from '@models/application';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ToastComponent} from '@shared/toasts/toast/toast.component';
import {Devise} from '@models/devise';
import {NgClass} from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouveau-groupe',
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent, FormsModule, ReactiveFormsModule, NgClass, ToastComponent],
  templateUrl: './nouveau-groupe.component.html',
  standalone: true,
  styleUrl: './nouveau-groupe.component.scss'
})
export class NouveauGroupeComponent implements OnInit {


  @ViewChild('timeOutToast', { static: true }) timeOutToast!: ToastComponent;
  @ViewChild('erreurCreationToast', { static: true }) erreurCreationToast!: ToastComponent;

  form!: FormGroup;
  isLoading = false;
  groupe: Groupe[] = [];

  groupes: Groupe = {
    id: 0,
    nom: '',
    applicationId: 0
  };

  applications: Application[] = [];
  isLoadingApplication = false;

  constructor(private applicationService : ApplicationService,private router:Router, private groupeService: GroupeService,private fb: FormBuilder ) {
  }

  ngOnInit() {
    this.getApplications();
    this.initForm();
  }

  creer(): void {

    this.isLoading = true;

    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      this.erreurCreationToast.show();
      this.isLoading = false;
      return;
    }

    const nouveauGroupe: Groupe = this.form.value;

    this.groupeService.creer(nouveauGroupe).subscribe({
      next: (res) => {
        this.form.reset();
        this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-groupes']);
        }, 2000);
        this.isLoading = false;
      },
      error: (err) => {
        this.erreurCreationToast.show();
        console.error('Erreur lors de la création du groupe :', err);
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
        this.isLoadingApplication = false;

      },
      error: (err) => {
        console.error('Erreur lors du chargement des applications :', err);
        this.isLoadingApplication = false;
      }
    });
  }

  // display success toasts
    showSuccessToast() {
      const toastEl = document.getElementById('successToast');
      if (toastEl) {
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
      }
    }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(50)]],
      applicationId: [null, [Validators.required]]
    });
  }

  markAllFieldsAsTouched(): void {
    this.form.markAllAsTouched();
  }

}
