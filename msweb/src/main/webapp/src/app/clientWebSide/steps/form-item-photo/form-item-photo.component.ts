import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Client } from '@models/client';
import { TypePiece, ValeurPiece } from '@models/valeur-piece';
import { ClientService } from '@services/msclient/client.service';
import { PieceService } from '@services/mspieces/piece.service';
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { FormDataService } from 'app/clientWebSide/service/form-data.service';

@Component({
  selector: 'kyc-form-item-photo',
  standalone: true,
  imports: [ToastComponent, CommonModule],
  templateUrl: './form-item-photo.component.html',
  styleUrl: './form-item-photo.component.scss',
})
export class FormItemPhotoComponent implements AfterViewInit {

  @ViewChild('fichierInvalide', { static: true })
  fichierInvalide!: ToastComponent;

  @ViewChild('ErreurEnregistrement', { static: true })
  ErreurEnregistrement!: ToastComponent;

  @ViewChild('validerEnregistrement', { static: true })
  validerEnregistrement!: ToastComponent;

  private clientService = inject(ClientService);
  private pieceService = inject(PieceService);

  isLoading: boolean = false;

  photo!: File;
  recto!: File;
  verso!: File;
  message: string = '';

  resultFromIA : any;

  ngAfterViewInit(): void {
    if ((window as any).initLegacyScripts) {
      (window as any).initLegacyScripts().then(() => {
        const FilePond = (window as any).FilePond;

        if (FilePond) {
          FilePond.registerPlugin(
            (window as any).FilePondPluginFileValidateType,
            (window as any).FilePondPluginImagePreview
          );

          // 🔁 Appel de la fonction pour initialiser chaque champ FilePond
          this.registerFilePond('#filepondPhoto', 'photo');
          this.registerFilePond('#filepondRecto', 'recto');
          this.registerFilePond('#filepondVerso', 'verso');
        } else {
          console.error("❌ FilePond n'est pas chargé !");
        }
      });
    }
  }


  constructor(private formDataService: FormDataService, private router: Router) { }

  onFileChange(event: any, type: 'photo' | 'recto' | 'verso') {
    const file = event.target.files?.[0];
    if (file) {
      this[type] = file;
    }
  }

  hasFieldError(type: string): boolean {
    return this.resultFromIA?.[type] === type;
  }

  hasPhotoFieldError(): boolean {
      const errors = ['photo_error', 'face_error', 'face_match_error', 'extension_error'];
      return errors.some(err => this.hasFieldError(err));
    }

    hasRectoFieldError(): boolean {
      const errors = ['recto_error', 'face_match_error', 'info_error_blur', 'extension_error'];
      return errors.some(err => this.hasFieldError(err));
    }

    hasVersoFieldError(): boolean {
      const errors = ['verso_error', 'info_error_blur', 'extension_error'];
      return errors.some(err => this.hasFieldError(err));
    }

  enregistrer() {
    console.log("données : ", this.formDataService.getAllData());


    if (this.photo && this.recto && this.verso) {

      this.isLoading = true;

      this.formDataService.setStep4({
        photo: this.photo,
        recto: this.recto,
        verso: this.verso
      });


      const data = this.formDataService.getAllData();

      const payload = {
        nom: data.step1!.nom,
        prenom: data.step1!.prenom,
        email: data.step1!.email,
        telephone: data.step1!.telephone,
        dateNaissance: data.step1!.dateNaissance,
        typePiece: data.step2!.typePiece,
        numeroPiece: data.step3!.numeroPiece,
        dateDelivrance: data.step3!.dateDelivrance,
        dateExpiration: data.step3!.dateExpiration,
        lieuNaissance: data.step3!.lieuNaissance
      };

      const clientToCreate = new Client({
        id: 0,
        nom: data.step1!.nom,
        prenom: data.step1!.prenom,
        email: data.step1!.email,
        telephone: data.step1!.telephone,
        dateNaissance: data.step1!.dateNaissance,
        lieuNaissance: data.step3!.lieuNaissance,
        solde: data.step1?.solde ?? 0,
        isFromWeb: true,
        vueParAdmin: false,
        profil: {
          id: 1,
          nom: '',
          description: '',
          niveau: 0
        },
        numeroCni: data.step3?.numeroPiece!,
        statut: (data.step1?.statut || 'Attente') as string,
        natureClient: {
          id: 1,
          nom: ''
        },
      });

      // this.clientService.creerClient(clientToCreate);

      this.formDataService
        .envoyerPourVerification(payload, this.photo, this.recto, this.verso)
        .subscribe({
          next: (result: any) => {
            console.log("statut : ", result.status)
            console.log('✅ Résultat API :', result);
            this.router.navigate(['/client/form-step/step-4'], {
              state: { resultat: result }
            });
            if (
              result.status === "success"
            ) {

              this.message = result.message;

              this.clientService.creerClient(clientToCreate).subscribe({
                next: (client) => {
                  //*********************** */

                  console.log("dans la création d'un type de piece")
                  const pieceUploadDto: ValeurPiece = {
                    typePiece: data.step2!.typePiece as TypePiece,
                    lieuDelivrance: 'Ekie-Amadou',
                    dateDelivrance: this.convertDate( data.step3!.dateDelivrance) || '',
                    dateExpiration: this.convertDate(data.step3!.dateExpiration) || '',
                    clientId: client.id,
                    autorite: 'Non renseignée',
                    photoClient: data.step4?.photo as File,
                    faceAvantFiles: data.step4?.recto ? [data.step4.recto as File] : [],
                    faceArriereFiles: data.step4?.verso ? [data.step4.verso as File] : [],
                  };

                  console.log("----------------------valeur piece", pieceUploadDto)

                  this.pieceService.uploadPieceFromWeb(pieceUploadDto).subscribe({
                    next: (data) => {
                      alert("resultat data ");
                      console.log("piece enregistrer ", data)
                    }, error: (err) => {

                    }
                  });

                  this.router.navigate(['/client/form-step/step-4'], {
                    state: { resultat: result }
                  });

                  this.validerEnregistrement.show();
                  this.isLoading = false;

                }
              });
            } else {
              this.resultFromIA = result;
              this.message = result.message;
              this.ErreurEnregistrement.show()
              this.isLoading = false;
            }
          },
          error: (err) => {
            console.error('❌ Erreur durant la vérification :', err);
            alert("Erreur lors de la vérification des données !");
            this.isLoading = false;
          }
        });

    } else {
      // this.markAllFieldsAsTouched();
      this.fichierInvalide.show();
      this.isLoading = false;
      return;
    }
  }

  private convertDate(date: string | Date): string {
    if (date instanceof Date) {
      return date.toISOString().split('T')[0]; // ✅ YYYY-MM-DD
    }
    if (typeof date === 'string' && date.includes('/')) {
      const [day, month, year] = date.split('/');
      return `${year}-${month}-${day}`; // ✅ Reformat en YYYY-MM-DD
    }

    return date;
  }



  registerFilePond(selector: string, type: 'photo' | 'recto' | 'verso') {
    const FilePond = (window as any).FilePond;
    const input = document.querySelector(selector) as HTMLInputElement;

    if (input) {
      const pond = FilePond.create(input, {
        allowMultiple: false,
        acceptedFileTypes: ['image/*'],
        labelIdle: 'Glissez & déposez vos fichiers ou cliquez ici',

        // ✅ Événement pour récupérer le fichier sélectionné
        onaddfile: (err: any, fileItem: any) => {
          if (!err && fileItem && fileItem.file) {
            this[type] = fileItem.file;
          }
        },

        // (optionnel) Supprimer le fichier
        onremovefile: () => {
          this[type] = undefined!;
        }
      });
    }
  }


  retour() {
    this.router.navigate(['/client/form-step/step-3']);
  }

  // markAllFieldsAsTouched(): void {
  //   Object.keys(this.transactionData.controls).forEach(field => {
  //     const control = this.transactionData.get(field);
  //     control?.markAsTouched({ onlySelf: true });
  //   });
  // }
}
