// client/steps/form-item-photo/form-item-photo.component.ts

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; // Ajoutez RouterLink ici si ce n'est pas déjà fait
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; // Ajoutez ReactiveFormsModule
import { CommonModule } from '@angular/common'; // Ajoutez CommonModule
import { Subject } from 'rxjs';
import { IClient, Client } from '@models/client';
import { takeUntil } from 'rxjs/operators';
import { FormDataService, IClientFormData } from '@services/form-data.service';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';

// Importations des services et modèles nécessaires
import { ClientService } from '@services/msclient/client.service';
import { PieceService } from '@services/mspieces/piece.service';
import { ValeurChampService } from '@services/msuaa/valeur-champ.service';

import { TypePiece, ValeurPiece } from '@models/valeur-piece';
import { ValeurChamp } from '@models/valeur-champ';
import { ChampDTO, TypeChamp } from '@models/champDTO';

@Component({
  selector: 'kyc-form-item-photo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // Assurez-vous que ces modules sont importés
  templateUrl: './form-item-photo.component.html',
  styleUrls: ['./form-item-photo.component.scss'],
})
export class FormItemPhotoComponent implements OnInit, OnDestroy {
  step4Form: FormGroup;
  finalFormData: IClientFormData | null = null;
  private unsubscribe$ = new Subject<void>();

  // Pour l'affichage des aperçus
  photoPreviewUrl: string | ArrayBuffer | null = null;
  rectoPreviewUrl: string | ArrayBuffer | null = null;
  versoPreviewUrl: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService,
    private toastr: ToastrService,
    private http: HttpClient,
    private clientService: ClientService,
    private pieceService: PieceService,
    private valeurChampService: ValeurChampService
  ) {
    this.step4Form = this.fb.group({
      photo: [null, Validators.required],
      fichierPieceIdentiteRecto: [null, Validators.required],
      fichierPieceIdentiteVerso: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.formDataService.currentFormData
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(data => {
        this.step4Form.patchValue({
          photo: data.photo,
          fichierPieceIdentiteRecto: data.fichierPieceIdentiteRecto,
          fichierPieceIdentiteVerso: data.fichierPieceIdentiteVerso
        }, { emitEvent: false });

        this.finalFormData = data;

        // Mettre à jour les aperçus lors du chargement des données
        this.updateFilePreview('photo', data.photo);
        this.updateFilePreview('fichierPieceIdentiteRecto', data.fichierPieceIdentiteRecto);
        this.updateFilePreview('fichierPieceIdentiteVerso', data.fichierPieceIdentiteVerso);
      });

    this.step4Form.valueChanges
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(values => {
        this.formDataService.updateFormData(values);
      });
  }

  onFileSelected(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      const file = input.files![0];
      this.step4Form.get(controlName)?.setValue(file);
      this.step4Form.get(controlName)?.markAsDirty();
      this.step4Form.get(controlName)?.updateValueAndValidity();

      this.updateFilePreview(controlName, file);
    } else {
      this.step4Form.get(controlName)?.setValue(null);
      this.updateFilePreview(controlName, null);
    }
  }

  removeFile(controlName: string): void {
    this.step4Form.get(controlName)?.setValue(null);
    this.step4Form.get(controlName)?.markAsDirty();
    this.step4Form.get(controlName)?.updateValueAndValidity();
    this.updateFilePreview(controlName, null);
    this.toastr.info(`Fichier ${controlName} supprimé.`);
  }

  private updateFilePreview(controlName: string, file: File | null | undefined): void {
    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = () => {
        if (controlName === 'photo') {
          this.photoPreviewUrl = reader.result;
        } else if (controlName === 'fichierPieceIdentiteRecto') {
          this.rectoPreviewUrl = reader.result;
        } else if (controlName === 'fichierPieceIdentiteVerso') {
          this.versoPreviewUrl = reader.result;
        }
      };
      reader.readAsDataURL(file);
    } else {
      if (controlName === 'photo') {
        this.photoPreviewUrl = null;
      } else if (controlName === 'fichierPieceIdentiteRecto') {
        this.rectoPreviewUrl = null;
      } else if (controlName === 'fichierPieceIdentiteVerso') {
        this.versoPreviewUrl = null;
      }
    }
  }

  // NOUVEAUX GETTERS POUR LE TEMPLATE
  get isPhotoPreviewUrlString(): boolean {
    // photoPreviewUrl peut être string ou ArrayBuffer. Les deux sont valides pour src.
    // L'important est de vérifier qu'il n'est pas null.
    return this.photoPreviewUrl !== null;
  }

  get isRectoPreviewUrlString(): boolean {
    return this.rectoPreviewUrl !== null;
  }

  get isVersoPreviewUrlString(): boolean {
    return this.versoPreviewUrl !== null;
  }


  async submitForm(): Promise<void> {
    if (this.step4Form.invalid) {
      this.step4Form.markAllAsTouched();
      this.toastr.error('Veuillez joindre tous les documents obligatoires.', 'Validation échouée');
      return;
    }

    const completeClientData = this.formDataService.getFormData();

    try {
      const clientToCreate = new Client({
        id: 0,
        nom: completeClientData.nom ?? '',
        prenom: completeClientData.prenom ?? '',
        email: completeClientData.email ?? '',
        telephone: completeClientData.telephone ?? '',
        solde: completeClientData.solde ?? 0,
        lieuNaissance: completeClientData.lieuNaissance ?? '',
        dateNaissance: completeClientData.dateNaissance ?? '',
        profil: completeClientData.profil!,
        numeroCni: completeClientData.numeroPieceIdentite ? parseInt(completeClientData.numeroPieceIdentite) : 0,
        statut: (completeClientData.statutClient || 'Attente') as string,
        natureClient: completeClientData.natureClient!,
        isFromWeb: false,
        vueParAdmin: true, 
      });
      clientToCreate.natureClient = completeClientData.natureClient
      const createdClient = await this.clientService.creerClient(clientToCreate).toPromise();
      if (!createdClient || !createdClient.id) {
        throw new Error("Erreur lors de la création du client : ID non reçu.");
      }

      if (completeClientData.dynamicFields && Object.keys(completeClientData.dynamicFields).length > 0) {
        const dynamicFieldsPromises: Promise<ValeurChamp>[] = [];
        const dynamicChampDTOs: ChampDTO[] = this.formDataService.getDynamicFormFields();

        for (const fieldName in completeClientData.dynamicFields) {
          const champDTO = dynamicChampDTOs.find(c => c.nom === fieldName);
          if (champDTO) {
            let valeur: any = completeClientData.dynamicFields[fieldName];

            if (champDTO.type === TypeChamp.FILE && valeur instanceof File) {
              valeur = valeur.name;
            } else if (typeof valeur === 'object' && valeur !== null && !(valeur instanceof Date)) {
              valeur = JSON.stringify(valeur);
            } else if (valeur instanceof Date) {
              valeur = valeur.toISOString().split('T')[0];
            } else {
              valeur = String(valeur);
            }

            const valeurChamp: ValeurChamp = {
              id: undefined,
              name: fieldName,
              valeur: valeur,
              idClient: createdClient.id,
              champ: champDTO,
            };
            dynamicFieldsPromises.push(this.valeurChampService.create(valeurChamp).toPromise() as Promise<ValeurChamp>);
          }
        }
        await Promise.all(dynamicFieldsPromises);
        //this.toastr.success('Champs dynamiques enregistrés avec succès !', 'Succès');
      }

      const pieceUploadDto: ValeurPiece = {
        clientId: createdClient.id,
        typePiece: completeClientData.typePieceIdentite as TypePiece,
        lieuDelivrance: completeClientData.lieuDelivrance || '',
        autorite: 'Non renseignée',
        dateDelivrance: completeClientData.dateDelivrance || '',
        dateExpiration: completeClientData.dateExpiration || '',
        photoClient: completeClientData.photo as File,
        faceAvantFiles: completeClientData.fichierPieceIdentiteRecto ? [completeClientData.fichierPieceIdentiteRecto as File] : [],
        faceArriereFiles: completeClientData.fichierPieceIdentiteVerso ? [completeClientData.fichierPieceIdentiteVerso as File] : [],
      };


      const uploadedPieces = await this.pieceService.uploadPiece(pieceUploadDto).toPromise();

      this.toastr.success(`Client ${createdClient.nom} créé avec succès !`, 'Succès');
      this.formDataService.resetFormData();
      this.router.navigate(['/kyc/admin/bloquer-client']);
    } catch (error) {
      console.error('Erreur lors de la soumission complète du formulaire:', error);
      this.toastr.error('Erreur lors de la soumission du formulaire. Veuillez réessayer.', 'Erreur');
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.step4Form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
