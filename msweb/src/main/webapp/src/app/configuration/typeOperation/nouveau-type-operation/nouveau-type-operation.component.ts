import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, MaxLengthValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Service } from '@models/service';
import { ITypeOperation, TypeOperationDTO } from '@models/typeOperation';
import { TypeOperationService } from '@services/configuration/type-operation.service';
import { ServiceService } from '@services/msuaa/service.service';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastComponent } from '@shared/toasts/toast/toast.component';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouveau-type-operation',
  imports: [RouterLink, SubHeaderComponent, CommonModule, ReactiveFormsModule, ToastComponent],
  templateUrl: './nouveau-type-operation.component.html',
  styleUrl: './nouveau-type-operation.component.scss'
})
export class NouveauTypeOperationComponent implements OnInit {

  @ViewChild('createToasts', { static: true })
  createToasts!: ToastComponent;
  @ViewChild('champsInvalideToast', { static: true })
  champsInvalideToast!: ToastComponent;

  private typeOperationService = inject(TypeOperationService);
  private serviceService = inject(ServiceService);
  public serviceListes: Service[] = [];
  private formBuilder = inject(FormBuilder);
  private selectedService !: Service;
  private typeOperation !: TypeOperationDTO;
  isLoading = false;


  ngOnInit(): void {
    this.service();
  }



  fb = new FormBuilder;

  typeOperationData = this.formBuilder.group({
    id: [0],
    nom: ["", Validators.required],
    serviceId: [null, Validators.required],
    limitableByConformity: [false, Validators.required]
  })

  resetForm(): void {
    this.typeOperationData.reset();
  }

  markAllFieldsAsTouched(): void {
    Object.keys(this.typeOperationData.controls).forEach(field => {
      const control = this.typeOperationData.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }


  creer(): void {
    const formData = this.typeOperationData.value;
    
    this.isLoading = true;

    if (this.typeOperationData.invalid) {
      this.markAllFieldsAsTouched();
      this.champsInvalideToast.show();
      this.isLoading = false;
      return;
    }

    this.serviceService.getById(formData.serviceId!).subscribe({
      next: (service) => {

        const typeOperation: TypeOperationDTO = {
          id: 0,
          nom: formData.nom!,
          code: 0,
          service: {
            id: service.id,
            application: {
              id: service.application?.id!,
              nom: service.application?.nom!,
              clePrivee: service.application?.clePrivee!,
              publicKey: service.application?.publicKey!
            },
            nom: service.nom,
            jeton: service.jeton
          },
          limitableByConformity: formData.limitableByConformity!,
        };

        console.log("type operation traitement : ", typeOperation);

        this.typeOperationService.creer(typeOperation).subscribe({
          next: (data) => {
            this.resetForm();
            this.createToasts.show();
            console.log("Type de transaction crée : ", data);
            this.isLoading = false;
          },
          error: (err) => {
            console.error("Erreur lors de la création :", err);
            this.isLoading = false;
          }
        });
      },
      error: (err) => {
        console.error("Service non trouvé :", err);
        this.isLoading = false
      }
    });
  }


  service(): void {

    this.serviceService.getAll().subscribe({
      next: (services) => {
        this.serviceListes = services;
        console.log("liste des services : ", this.serviceListes);

      }, error: (err) => {
        console.log("Erreur : ", err);

      }
    })

  }

  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

}
