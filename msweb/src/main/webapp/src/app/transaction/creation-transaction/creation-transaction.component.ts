import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Client, IClient } from '@models/client';
import { Devise } from '@models/devise';
import { Profil } from '@models/profil';
import { TransactionStats } from '@models/transactionStats';
import { DeviseService } from '@services/configuration/devise.service';
import { TransactionService } from '@services/msTransaction/transaction.service';
import flatpickr from 'flatpickr';
import { catchError, EMPTY, forkJoin, map, of, switchMap } from 'rxjs';
import { ToastComponent } from '@shared/toasts/toast/toast.component';
import { ProfilConfig } from '@models/ProfilConfig';
import { AuthServerProvider } from '@core/auth/auth-jwt.service';
import { Utilisateur } from '@core/auth/Utilisateur.model';
import { ITransaction } from '@models/transaction';
import { CommonModule } from '@angular/common';
import { Natureclient } from '@models/natureclient';
import { TypeOperationService } from '@services/configuration/type-operation.service';
import { TypeOperationDTO } from '@models/typeOperation';
import { SubHeaderComponent } from "../../shared/sub-header/sub-header.component";

declare var bootstrap: any;

@Component({
  selector: 'kyc-creation-transaction',
  standalone: true,
  imports: [ReactiveFormsModule, ToastComponent, CommonModule, SubHeaderComponent],
  templateUrl: './creation-transaction.component.html',
  styleUrl: './creation-transaction.component.scss'
})
export class CreationTransactionComponent implements AfterViewInit, OnInit {

  // @ViewChild('montantToast') montantToast!: ToastComponent;
  @ViewChild('montantToast', { static: true })
  montantToast!: ToastComponent;
  @ViewChild('seuilNbTransaction', { static: true })
  seuilNbTransaction!: ToastComponent;
  @ViewChild('montantseuil', { static: true })
  montantseuil!: ToastComponent;
  @ViewChild('clientBlacklistToast', { static: true })
  clientBlacklistToast!: ToastComponent;
  @ViewChild('montantSupAuSoldeToast', { static: true })
  montantSupAuSoldeToast!: ToastComponent;
  @ViewChild('statusInactif', { static: true })
  statusInactif!: ToastComponent;
  @ViewChild('statusError', { static: true })
  statusError!: ToastComponent;
  @ViewChild('transactionOk', { static: true })
  transactionOk!: ToastComponent;
  @ViewChild('seuilNbTransactionMensuel', { static: true })
  seuilNbTransactionMensuel!: ToastComponent;
  @ViewChild('montantseuilMensuel', { static: true })
  montantseuilMensuel!: ToastComponent;
  @ViewChild('seuilNbTransactionAnnuel', { static: true })
  seuilNbTransactionAnnuel!: ToastComponent;
  @ViewChild('montantseuilAnnuel', { static: true })
  montantseuilAnnuel!: ToastComponent;
  @ViewChild('attenteValidationClient', { static: true })
  attenteValidationClient!: ToastComponent;
  @ViewChild('champsInvalideToast', { static: true })
  champsInvalideToast!: ToastComponent;

  @ViewChild(ToastComponent) toast!: ToastComponent;


  transactionService = inject(TransactionService);
  typeOperationService = inject(TypeOperationService);
  ListClient: Client[] = [];
  clientProfil !: Profil;
  natureClient !: Natureclient;
  profilConfig !: ProfilConfig;
  transationStat !: TransactionStats;
  currentUser: Utilisateur | null = null;
  backOfficeId?: number;
  isLoading: boolean = false;
  villeClient: string = "";
  villeAgence: string = "";
  authService = inject(AuthServerProvider);

  // variable qui represente un client
  clientTransaction !: IClient;

  // profilConfig
  clientProfilConfig !: ProfilConfig;

  public transactionRef = '';


  private formBuilder = inject(FormBuilder);
  private deviseService = inject(DeviseService)

  public listDevise: Devise[] = [];
  public listeTypeOperation: TypeOperationDTO[] = [];

  ngOnInit(): void {
    this.getClient();
    this.getDevises();
    this.getTypeOperation()
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Recherche dynamique du client par numéro CNI
      this.transactionData.get('expediteur')?.valueChanges
        .pipe(
          switchMap(value => {
            if (value && value.length === 9) {
              return this.transactionService.getClientProfilConfig(Number(value));
            } else {
              return of(null);
            }
          }),
          catchError(() => of(null))
        )
        .subscribe(profilConfig => {
          if (profilConfig) {
            this.clientProfilConfig = profilConfig;
            console.log("transaction client : ", this.clientProfilConfig);
          } else {
            this.clientProfilConfig = undefined!;
          }
        });


  }

  public transactionData = this.formBuilder.group({
    montantTransaction: this.formBuilder.control<number | null>(null, {
      validators: [Validators.required]
    }),
    expediteur: this.formBuilder.control<string | null>(null, {
      validators: [
        Validators.required,
        Validators.pattern('^[0-9]+$'),
        Validators.maxLength(9)
      ]
    }),
    destinateur: this.formBuilder.control<number | null>(null, {
      validators: [
        Validators.required,
        Validators.pattern('^[0-9]+$'),
        Validators.minLength(9),
        Validators.maxLength(10)
      ]
    }),
    typeTransaction: this.formBuilder.control<number | null>(null, {
      validators: [Validators.required]
    }),
    paysExpediteur: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    }),
    paysDestinateur: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    }),
    nomDestinateur: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    }),
    prenomDestinateur: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    }),
    devise: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    }),
    agenceTransaction: this.formBuilder.control<string | null>(null, {
      validators: [Validators.required]
    })
  });


  resetForm(): void {
    this.transactionData.reset();
  }


  getTypeOperation(): void {
    this.typeOperationService.listeTypeOperation().subscribe({
      next: (data) => {
        this.listeTypeOperation = data;
        console.log("liste des types d'operation : ", this.listeTypeOperation);

      }
    })
  }


  getDevises(): void {
    this.deviseService.lister().subscribe({
      next: (data) => {
        this.listDevise = data;
        console.log("liste des pays : ", this.listDevise);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des pays', err);
      }
    });
  }

  // Etape 1 : recuperer la liste des client
  getClient(): void {
    this.transactionService.getClient().subscribe({
      next: (data) => {
        this.ListClient = data;
        console.log("liste des clients : ", this.ListClient);
        console.log("reference de la transaction : ", this.transactionRef);

      },
      error: (err) => {
        console.error("Erreur lors du chargement client : ", err);
      }
    });
  }


  onSaveTransaction(): void {

    this.isLoading = true;
    // toujours mettre à jour les champs avant la validation.
    this.transactionData.updateValueAndValidity();

    const formData = this.transactionData.value;

    if (this.transactionData.invalid) {
      this.markAllFieldsAsTouched();
      this.champsInvalideToast.show();
      this.isLoading = false;
      return;
    }

    this.transactionService.getClientByNumeroCNI(Number(formData.expediteur!)).subscribe({
      next: (clientData) => {


        this.clientTransaction = clientData;
        console.log("client : ", this.clientTransaction);

        // recuperation du profil du client
        this.clientProfil = this.clientTransaction.profil!;

        // recupération de la nature d'un client
        this.natureClient = this.clientTransaction.natureClient!;

        this.isLoading = true;
        const client: Client = {
          id: clientData.id,
          nom: clientData.nom,
          prenom: clientData.prenom,
          email: clientData.email,
          telephone: clientData.telephone,
          ville: clientData.ville,
          solde: clientData.solde,
          lieuNaissance: clientData.lieuNaissance,
          dateNaissance: clientData.dateNaissance,
          countryIsoCode: clientData.countryIsoCode,
          motif: clientData.motif,
          isblaclist: clientData.isblaclist,
          profil: clientData.profil,
          numeroCni: clientData.numeroCni,
          statut: clientData.statut,
          natureClient: clientData.natureClient,
          isFromWeb: false,
          vueParAdmin: true,
        }

        const transaction: ITransaction = {
          id: 0,
          montantTransaction: formData.montantTransaction ?? 0,
          expediteur: Number(formData.expediteur!),
          destinateur: formData.destinateur!,
          typeTransaction: {
            id: formData.typeTransaction!,
            nom: '',
            code: 0,
            limitableByConformity: false,
            service: {

            }
          },
          paysExpediteur: formData.paysExpediteur!,
          paysDestinateur: formData.paysDestinateur!,
          nomDestinateur: formData.nomDestinateur!,
          prenomDestinateur: formData.prenomDestinateur!,
          devise: formData.devise!,
          agenceTransaction: formData.agenceTransaction!,
          backOfficeId: this.currentUser?.id,

        };

        this.transactionService.saveTransaction(transaction, client).subscribe({
          next: data => {
            this.transactionOk.show();
            console.log("Transaction enregistrée avec succès :", data);
            this.resetForm();
            this.isLoading = false;
          },
          error: (err) => {
            // erreur, on affiche le toast rouge avec le message du backend
            this.toast.type = 'danger';
            this.toast.titre = 'Erreur';
            this.isLoading = false;
            this.toast.message = err.message || 'Erreur inconnue';
            this.toast.show();
            this.isLoading = false;
          }
        });

      }
    }
    )

  }

  markAllFieldsAsTouched(): void {
    Object.keys(this.transactionData.controls).forEach(field => {
      const control = this.transactionData.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }



  ngAfterViewInit(): void {
    flatpickr("#date", {
      dateFormat: "d/m/Y",
      allowInput: true
    });
  }

}
