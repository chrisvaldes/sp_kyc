import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { Devise } from '@models/devise';
import { DeviseService } from '@services/configuration/devise.service';
import { Application } from '@models/application';
import { ApplicationService } from '@services/msuaa/application-service.service';
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { CommonModule } from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouvelle-devise',
  standalone: true,
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent, ReactiveFormsModule, ToastComponent, CommonModule],
  templateUrl: './nouvelle-devise.component.html',
  styleUrl: './nouvelle-devise.component.scss'
})
export class NouvelleDeviseComponent implements OnInit {

  @ViewChild('timeOutToast', { static: true }) timeOutToast!: ToastComponent;
  @ViewChild('erreurCreationToast', { static: true }) erreurCreationToast!: ToastComponent;

  form!: FormGroup;
  devises: Devise[] = [];
  applications: Application[] = [];
  isLoading = false;
  isLoadingApplication = false;

  constructor(
    private fb: FormBuilder,
    private deviseService: DeviseService,
    private applicationService: ApplicationService,
    private router: Router,

  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getApplications();
  }

  initForm(): void {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.maxLength(10)]],
      nom: ['', [Validators.required, Validators.maxLength(50)]],
      applicationId: [null, [Validators.required]]
    });
  }

  creer(): void {

    this.isLoading = true;

    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      this.erreurCreationToast.show();
      this.isLoading = false;
      return;
    }

    const nouvelleDevise: Devise = this.form.value;

    this.deviseService.creer(nouvelleDevise).subscribe({
      next: (res) => {
        this.devises.push(res);
        this.form.reset();
         // Afficher le toast de succès
         this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-devises']);
        }, 2000);
        this.isLoading = false;
      },
      error: (err) => {
        this.erreurCreationToast.show();
        console.error('Erreur lors de la création de la devise :', err);
        this.isLoading = false;
      }
    });
  }

  getApplications(): void {
    this.isLoadingApplication = true;
    this.applicationService.getAll().subscribe({
      next: (data) => {
        this.applications = data;
        this.isLoadingApplication = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des applications :', err);
        this.isLoadingApplication = false;
      }
    });
  }

  markAllFieldsAsTouched(): void {
    this.form.markAllAsTouched();
  }

  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
