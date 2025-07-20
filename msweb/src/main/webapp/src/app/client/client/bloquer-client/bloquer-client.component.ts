import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {CommonModule, DatePipe, NgOptimizedImage} from '@angular/common'; // Ajout de DatePipe
import { ClientService } from '@services/msclient/client.service';
import { IClient } from '@models/client';
import {Subject, takeUntil, debounceTime, distinctUntilChanged, take, catchError, of} from 'rxjs'; // Ajout de debounceTime, distinctUntilChanged
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import {ModalSupprimerComponent} from '@shared/modal/modal-supprimer/modal-supprimer.component';
import {ToastSupprimerComponent} from '@shared/toasts/toast-supprimer/toast-supprimer.component';
import {ToastSuccessComponent} from '@shared/toasts/toast-success/toast-success.component';
import {SubHeaderComponent} from '@shared/sub-header/sub-header.component';
import {Statut} from '@models/client-dynamic';
import {PieceService} from '@services/mspieces/piece.service';
import {ValeurPieceWithUrlDTO} from '@models/valeur-piece-with-url-dto';
import {ITEMS_PER_PAGE} from '@config/pagination.constants';
import {ToastrService} from 'ngx-toastr';
import {ValeurChampService} from '@services/msuaa/valeur-champ.service';
import {ValeurChamp} from '@models/valeur-champ';
import {UtilisateurPagination} from '@core/request/request.model';
import { interval, Subscription } from 'rxjs';


// Interface pour les paramètres de pagination et de filtre pour Client
// Similaire à UtilisateurPagination mais pour ClientCriteria
export interface ClientPagination {
  page?: number;
  size?: number;
  sort?: string[];
  'nom.contains'?: string;
  'prenom.contains'?: string;
  'email.contains'?: string;
  'statut.notEquals'?: Statut;
  'statut.equals'?: Statut;
  // Pour le filtre par statut
}

declare var bootstrap: any; // Pour les modales Bootstrap

@Component({
  selector: 'kyc-bloquer-client',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    NgbPagination,
    DatePipe, // Pour formater les dates dans le template
    ModalSupprimerComponent, // Décommentez si vous utilisez
    ToastSupprimerComponent, // Décommentez si vous utilisez
    ToastSuccessComponent,
    SubHeaderComponent,
    NgOptimizedImage,
    ReactiveFormsModule,
// Décommentez si vous utilisez

  ],
  templateUrl: './bloquer-client.component.html',
  styleUrls: ['./bloquer-client.component.scss'],
})
export class BloquerClientComponent implements OnInit, OnDestroy {
  clients: IClient[] = [];
  valeursPieces: ValeurPieceWithUrlDTO[] = [];
  isLoading = false;
  totalItems = 0;
  page = 0; // Page actuelle (1-indexed pour NgbPagination)
  valeurChamps: ValeurChamp[] = [];
  blocageForm!: FormGroup;
  private clientSubscription!: Subscription;



  // Filtres
  filter = {
    nomPrenom: '', // Pour la recherche combinée nom/prénom
    email: '',
    statut: '' as Statut | '' // Pour le filtre par statut, peut être vide au début
  };

  // Request object pour la pagination et les filtres, basé sur ClientCriteria de Spring Boot
  request: ClientPagination = {
    page: 0, // Spring Data JPA est 0-indexed
    size: ITEMS_PER_PAGE,
    sort: ['id,asc'] // Tri par défaut
  };

  @Input() client!: IClient;
  motif: string = '';
  enCours: boolean = false;

  protected selectedClient: IClient | null = null;
  public readonly StatutEnum = Statut; // Exposer l'enum au template

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<void>(); // Pour gérer le debounce des recherches

  constructor(private clientService: ClientService,private fb: FormBuilder,private pieceService: PieceService,private router:Router,private toastr: ToastrService,private valeurChampService:ValeurChampService) {}

  ngOnInit(): void {
    this.blocageForm = this.fb.group({
      motif: ['', [Validators.required, Validators.minLength(3)]]
    });

    // Écouter les changements des filtres pour appliquer le debounce
    this.searchSubject.pipe(
      debounceTime(400), // Attendre 400ms après la dernière saisie
      distinctUntilChanged(), // N'émettre que si la valeur a changé
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.page = 1; // Toujours réinitialiser la page à 1 lors d'une nouvelle recherche
      this.loadClients();
    });

    this.loadClients(); // Chargement initial

    this.clientSubscription = interval(30000).subscribe(() => {
        this.loadClients();
    });
    
  }


  loadClients(request?: ClientPagination): void {
    this.isLoading = true;

    // Appliquer les filtres à l'objet de requête
    this.request['nom.contains'] = this.filter.nomPrenom;
    this.request['prenom.contains'] = this.filter.nomPrenom; // Appliquer le même filtre sur le prénom
    this.request['email.contains'] = this.filter.email;
    this.request['statut.notEquals'] = this.StatutEnum.Inactif;

    this.clientService.listerClients(this.request).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (res: HttpResponse<IClient[]>) => {
        this.isLoading = false;
        this.totalItems = Number(res.headers.get('X-Total-Count') || 0);
        this.clients = res.body || [];
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erreur lors du chargement des clients:', err);
        // Gérer l'erreur, par exemple avec ToastrService
      }
    });
  }
 

  // Méthode pour déclencher la recherche avec debounce
  onSearchInputChange(): void {
    this.searchSubject.next();
  }

  // Ouvre le modal et initialise le formulaire
  openBloquerClientModal(client: IClient): void {
    this.selectedClient = client;
    this.blocageForm.reset();
  }

  // Appelle le service pour bloquer le client
  bloquerClient(): void {
    if (!this.selectedClient) return;

    const motif = this.blocageForm.get('motif')?.value;

    this.clientService.bloquerClient(this.selectedClient.id, motif).subscribe({
      next: () => {
        // Fermer le modal manuellement (car Bootstrap natif ne ferme pas automatiquement)
        const modalEl = document.getElementById('bloquerClientModal');
        if (modalEl) {
          const modalInstance = bootstrap.Modal.getInstance(modalEl) ?? new bootstrap.Modal(modalEl);
          modalInstance.hide();
          this.showSuccessToast('Client bloqué avec succès !!!');
          setTimeout(() => {
            this.router.navigate(['kyc/admin/debloquer-client']);
          }, 2000);
        }



      },
      error: (err) => {
        console.error('Erreur blocage :', err);
      }
    });
  }



  onFilterStatusChange(): void {
    this.page = 1; // Réinitialiser la page lors du changement de statut
    this.loadClients();
  }


  // --- Logique pour les modales d'édition et suppression (adaptée de votre code utilisateur) ---

  openEditModal(client: IClient): void {
    this.selectedClient = { ...client }; // Cloner l'utilisateur sélectionné
    const modalEl = document.getElementById('editClientModal'); // Assurez-vous d'avoir cet ID dans votre HTML
    this.pieceService.getPiecesByClient(this.selectedClient.id).subscribe({
      next: (res: ValeurPieceWithUrlDTO[]) => {
        console.log("id : ", res)
        this.valeursPieces = res ?? [];
        
        },
      error: (err) => {
        console.error('Erreur lors du chargement des pièces du client :', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }
  viewDetails(client: IClient): void {
    // Cloner le client sélectionné
    this.selectedClient = { ...client };
    this.isLoading = true;
    this.valeurChampService.getValeurChampsByClientId(client.id).subscribe({
      next: (data: ValeurChamp[]) => {
        this.valeurChamps = data;
        console.log('Données ValeurChamp reçues :', data);
      },
      error: (err) => {

        this.valeurChamps = []; // Efface les résultats en cas d'erreur
        console.error('Erreur API :', err);
      }
    });

    this.pieceService.getPiecesByClient(this.selectedClient.id).subscribe({
      next: (res: ValeurPieceWithUrlDTO[]) => {
        console.log("id : ", res)
        this.valeursPieces = res ?? [];
        const modalEl = document.getElementById('viewFieldModal');
        if (modalEl) {
          const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
          modal.show();  // Affiche la modale
        }

        },
      error: (err) => {
        console.error('Erreur lors du chargement des pièces du client :', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });

  }


  updateClient(): void {
    if (this.selectedClient) {
      this.clientService.modifierClient(this.selectedClient.id, this.selectedClient).subscribe({
        next: (updatedClient) => {
          this.loadClients();
          this.selectedClient = null;
          this.showSuccessToast('Client modifié avec succès !!!'); // Utiliser un message générique ou une méthode de Toastr
          const modalEl = document.getElementById('editClientModal');
          if (modalEl) {
            bootstrap.Modal.getInstance(modalEl)?.hide(); // Cacher la modale
          }
        },
        error: (err) => {
          console.error("Erreur lors de la mise à jour du client", err);
          // Afficher un toast d'erreur
        }
      });
    }
  }

  openDeleteModal(client: IClient): void {
    this.selectedClient = client;
    const modalEl = document.getElementById('deleteClientModal'); // Assurez-vous d'avoir cet ID dans votre HTML
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  deleteClient(): void {
    if (this.selectedClient && this.selectedClient.id) {
      // Pour les clients, votre endpoint de suppression est DELETE /{id}
      // Si "désactiver" est une opération distincte comme pour l'utilisateur, ajustez.
      // Basé sur votre contrôleur Spring Boot, c'est un DELETE direct.
      this.clientService.supprimerClient(this.selectedClient.id).subscribe({
        next: () => {
          this.showSuccessToast('Client supprimé avec succès !!!');
          this.loadClients();
          this.selectedClient = null;
          const modalEl = document.getElementById('deleteClientModal');
          if (modalEl) {
            bootstrap.Modal.getInstance(modalEl)?.hide(); // Cacher la modale
          }
        },
        error: (err) => {
          console.error('Erreur de suppression', err);
          // Afficher un toast d'erreur
        }
      });
    }
  }


  // Placeholder pour les toasts (remplacez par votre implémentation ToastrService)
  showSuccessToast(message: string) {
    console.log("SUCCESS:", message);
    // Exemple avec ToastrService (si importé et injecté)
    // this.toastr.success(message, 'Opération réussie');
    const toastEl = document.getElementById('successToastClient'); // Assurez-vous d'avoir cet ID
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  showErrorToast(message: string) {
    console.error("ERROR:", message);
    // this.toastr.error(message, 'Erreur');
    const toastEl = document.getElementById('errorToastClient'); // Créez un ID pour l'erreur
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }


  // --- Fonctions utilitaires pour l'affichage conditionnel du statut ---
  getStatutClass(statut: Statut): string {
    switch (statut) {
      case Statut.Actif:
        return 'status-actif'; // Classe CSS pour le vert
      case Statut.Inactif:
        return 'status-bloque'; // Classe CSS pour le rouge
      case Statut.Attente:
        return 'status-attente'; // Classe CSS pour le bleu
      default:
        return '';
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.searchSubject.complete(); // Terminer aussi le Subject de recherche

    if (this.clientSubscription) {
       this.clientSubscription.unsubscribe();
    }
  }

  protected readonly ITEMS_PER_PAGE = ITEMS_PER_PAGE;
}
