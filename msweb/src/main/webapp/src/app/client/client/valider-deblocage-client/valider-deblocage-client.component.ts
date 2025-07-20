import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import flatpickr from 'flatpickr';
import {TypePiece, ValeurPiece} from '@models/valeur-piece';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {PieceService} from '@services/mspieces/piece.service';
import {ClientService} from '@services/msclient/client.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-valider-deblocage-client',
  imports: [RouterLink, ToastSuccessComponent, ReactiveFormsModule],
  templateUrl: './valider-deblocage-client.component.html',
  standalone: true,
  styleUrl: './valider-deblocage-client.component.scss'
})
export class ValiderDeblocageClientComponent implements AfterViewInit,OnInit {
  pieceForm!: FormGroup;

  nouvelleFaceAvantPreview: string | ArrayBuffer | null = null;
  nouvelleFaceArrierePreview: string | ArrayBuffer | null = null;
  nouvellePhotoClientPreview: string | ArrayBuffer | null = null;

  pieceRectoUrl: string = 'picture/card-id.jpg'; // URL par défaut ou à charger dynamiquement

  // typePieceOptions n'est plus nécessaire car le champ a été retiré du formulaire HTML.
  // typePieceOptions = Object.values(TypePiece);

  currentClientId: number = 0;
  currentPieceTypeToReplace: TypePiece = TypePiece.CNI; // Ceci doit toujours être défini car c'est un @PathVariable du backend

  constructor(
    private fb: FormBuilder,
    private pieceService: PieceService,
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService
  ) { }

  ngOnInit(): void {
    // Récupération du clientId et du typePiece à remplacer depuis l'URL
    this.route.paramMap.subscribe(params => {
      this.currentClientId = Number(params.get('clientId'));
      console.log("currrent id client : ",this.currentClientId)
      const type = params.get('typePiece');
      if (type && Object.values(TypePiece).includes(type as TypePiece)) {
        this.currentPieceTypeToReplace = type as TypePiece;
      } else {
        // Gérer le cas où le type de pièce n'est pas fourni dans l'URL ou est invalide
        // Par exemple, rediriger ou afficher un message d'erreur
        console.error("Le type de pièce à remplacer n'est pas spécifié ou est invalide dans l'URL.");
        // this.router.navigate(['/error-page']);
      }
    });


// Validateur personnalisé correctement typé
    const dateRangeValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
      const group = control as FormGroup;
      const dateDelivrance = group.get('dateDelivrance')?.value;
      const dateExpiration = group.get('dateExpiration')?.value;
      if (dateDelivrance && dateExpiration && dateDelivrance >= dateExpiration) {
        return { dateRangeInvalid: true };
      }
      return null;
    };

    this.pieceForm = this.fb.group({
      dateDelivrance: ['', Validators.required],
      dateExpiration: ['', Validators.required],
      faceAvantFiles: [null, Validators.required],
      faceArriereFiles: [null, Validators.required],
      photoClient: [null]
    }, { validators: dateRangeValidator });

  }


  onFileChange(event: any, field: 'faceAvantFiles' | 'faceArriereFiles' | 'photoClient'): void {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();

      reader.onload = (e: any) => {
        if (field === 'photoClient') {
          this.nouvellePhotoClientPreview = e.target.result;
        } else if (field === 'faceAvantFiles') {
          this.nouvelleFaceAvantPreview = e.target.result;
        } else if (field === 'faceArriereFiles') {
          this.nouvelleFaceArrierePreview = e.target.result;
        }
      };
      reader.readAsDataURL(file);

      // Mettre à jour la valeur du FormControl pour la validation
      if (field === 'photoClient') {
        this.pieceForm.get(field)?.setValue(file);
      } else {
        this.pieceForm.get(field)?.setValue([file]);
      }
      this.pieceForm.get(field)?.updateValueAndValidity();
    } else {
      // Réinitialiser le champ et l'aperçu si aucun fichier n'est sélectionné
      if (field === 'photoClient') {
        this.pieceForm.get(field)?.setValue(null);
        this.nouvellePhotoClientPreview = null;
      } else if (field === 'faceAvantFiles') {
        this.pieceForm.get(field)?.setValue(null);
        this.nouvelleFaceAvantPreview = null;
      } else if (field === 'faceArriereFiles') {
        this.pieceForm.get(field)?.setValue(null);
        this.nouvelleFaceArrierePreview = null;
      }
      this.pieceForm.get(field)?.updateValueAndValidity();
    }
  }

  /**
   * Gère la soumission du formulaire de remplacement de pièce.
   * Utilise les valeurs du formulaire réactif.
   */
  onSubmitReplacePiece(): void {
    this.pieceForm.markAllAsTouched(); // Marquer tous les contrôles comme "touchés"

    if (this.pieceForm.valid) {
      // Vérifier si currentClientId et currentPieceTypeToReplace sont valides
      if (this.currentClientId === 0 || !this.currentPieceTypeToReplace) {
        console.error('Erreur: L\'ID du client ou le type de pièce à remplacer n\'est pas défini ou invalide.');
        // Afficher un message d'erreur à l'utilisateur si nécessaire
        return;
      }
      this.clientService.debloquerClient(this.currentClientId).subscribe({
        next: (message) => {
          console.log("I am there")
        },
        error: (err) => {
          console.error(err);
        }
      });


      // Créer l'objet ValeurPiece à partir des valeurs du formulaire et des fichiers
      // Le typePiece est maintenant pris directement de `currentPieceTypeToReplace`
      const nouvellePiece: ValeurPiece = {
        ...this.pieceForm.value, // Copie les champs du formulaire (lieuDelivrance, autorite, dates)
        typePiece: this.currentPieceTypeToReplace, // Le type de pièce est imposé par le contexte
        clientId: this.currentClientId, // Ajoute le clientId dynamique
        faceAvantFiles: this.pieceForm.get('faceAvantFiles')?.value,
        faceArriereFiles: this.pieceForm.get('faceArriereFiles')?.value,
        photoClient: this.pieceForm.get('photoClient')?.value,
      };

      console.log('Nouvelle pièce à envoyer:', nouvellePiece);

      this.pieceService.remplacerPiece(
        this.currentClientId,
        this.currentPieceTypeToReplace,
        nouvellePiece
      ).subscribe({
        next: () => {
          console.log('Pièce remplacée avec succès !');
          this.showSuccessToast();
          this.pieceForm.reset(); // Réinitialise le formulaire
          // Réinitialisez aussi les aperçus et les contrôles de fichier
          this.nouvelleFaceAvantPreview = null;
          this.nouvelleFaceArrierePreview = null;
          this.nouvellePhotoClientPreview = null;
          this.pieceForm.get('faceAvantFiles')?.setValue(null);
          this.pieceForm.get('faceArriereFiles')?.setValue(null);
          this.pieceForm.get('photoClient')?.setValue(null);
          this.showSuccessToast()
          // Redirection ou autre logique après succès
          setTimeout(() => {
            this.router.navigate(['/kyc/admin/bloquer-client']);
          }, 2000);
        },
        error: (error) => {
          console.error('Erreur lors du remplacement de la pièce :', error);
          // Gérer les erreurs
        }
      });
    } else {
      console.error('Formulaire invalide. Veuillez vérifier les champs.');
    }
  }

  showSuccessToast(): void {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  ngAfterViewInit(): void {
  }

}
