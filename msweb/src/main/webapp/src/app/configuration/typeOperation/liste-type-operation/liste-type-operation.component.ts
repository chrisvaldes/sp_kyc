import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Service } from '@models/service';
import { ITypeOperation, TypeOperationDTO } from '@models/typeOperation';
import { TypeOperationService } from '@services/configuration/type-operation.service';
import { ServiceService } from '@services/msuaa/service.service';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastSupprimerComponent } from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import { ModalSupprimerComponent } from "../../../shared/modal/modal-supprimer/modal-supprimer.component";
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { CommonModule } from '@angular/common';

declare var bootstrap: any;

@Component({
  selector: 'kyc-liste-type-operation',
  imports: [SubHeaderComponent, ReactiveFormsModule, ModalSupprimerComponent, ToastComponent, CommonModule],
  templateUrl: './liste-type-operation.component.html',
  styleUrl: './liste-type-operation.component.scss'
})
export class ListeTypeOperationComponent implements OnInit {

  @ViewChild('deleteToasts', { static: true })
  deleteToasts!: ToastComponent;
  @ViewChild('updateToasts', { static: true })
  updateToasts!: ToastComponent;
  @ViewChild('champsInvalideToast', { static: true })
  champsInvalideToast!: ToastComponent;

  private typeOperationService = inject(TypeOperationService); // ✅ Explicit type

  public listeTypeOperations: ITypeOperation[] = [];
  private typeOperation !: ITypeOperation;
  private serviceService = inject(ServiceService);
  public serviceListes: Service[] = [];
  typeOperationData!: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder) { }


  ngOnInit(): void {
    this.liste();
    this.service();

    this.typeOperationData = this.fb.group({
      id: [0],
      nom: ['', Validators.required],
      serviceId: ['', Validators.required],
      limitableByConformity: [false]
    });
  }

  private formBuilder = inject(FormBuilder);


  markAllFieldsAsTouched(): void {
    Object.keys(this.typeOperationData.controls).forEach(field => {
      const control = this.typeOperationData.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }



  liste(): void {
    this.isLoading = true;
    this.typeOperationService.listeTypeOperation().subscribe({
      next: (typeOperations) => {
        this.listeTypeOperations = typeOperations;
        this.liste();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des types d’opération : ', err);
      }
    });
  }

  getData(typeOperation: ITypeOperation): void {
    console.log("type operation id : ", typeOperation);

    this.typeOperationData.patchValue({
      id: typeOperation.id,
      nom: typeOperation.nom,
      serviceId: typeOperation.service.id,
      limitableByConformity: typeOperation.limitableByConformity // attention au nom
    });
  }

  updateTypeOperation() {

    const formValue = this.typeOperationData.value;

    this.isLoading = true

    if (this.typeOperationData.invalid) {
      this.markAllFieldsAsTouched();
      this.champsInvalideToast.show();
      this.isLoading = false;
      return;
    }

    const updatedTypeOperation: TypeOperationDTO = {
      id: formValue.id,
      nom: formValue.nom!,
      code: 0,
      limitableByConformity: formValue.limitableByConformity!,
      service: {
        id: formValue.serviceId!,
        nom: '',
        application: {
          id: 0,
          nom: '',
          clePrivee: '',
          publicKey: ''
        },
        jeton: ''
      }
    };

    this.typeOperationService.modifierTypeOperation(updatedTypeOperation).subscribe({
      next: (data) => {
        this.updateToasts.show();
        console.log("-----> ", data);
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Erreur lors de la requête HTTP :", err);
        this.isLoading = false;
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
  // DEBUT SUPPRESSION
  typeOperationToDelete: TypeOperationDTO | null = null;

  openDeleteModal(typeOperation: TypeOperationDTO): void {

    this.typeOperationToDelete = typeOperation;


    // Attendre que le DOM se mette à jour, puis ouvrir la modale Bootstrap
    setTimeout(() => {
      const modalEl = document.getElementById('deleteModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 0);
  }

  confirmDelete(): void {
    if (!this.typeOperationToDelete) return;

    this.typeOperationService.supprimer(this.typeOperationToDelete.id).subscribe({
      next: () => {
        this.liste();
        this.deleteToasts.show();
      },
      error: (err) => console.error('Erreur suppression :', err)
    });
  }

  //  FIN SUPPRESSION
  // display success toasts
  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
