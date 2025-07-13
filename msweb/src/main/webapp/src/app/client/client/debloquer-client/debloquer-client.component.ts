import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {SubHeaderComponent} from '@shared/sub-header/sub-header.component';
import {CommonModule, DatePipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {IClient} from '@models/client';
import {ValeurPieceWithUrlDTO} from '@models/valeur-piece-with-url-dto';
import {Statut} from '@models/client-dynamic';
import {debounceTime, distinctUntilChanged, Subject, takeUntil} from 'rxjs';
import {ClientService} from '@services/msclient/client.service';
import {PieceService} from '@services/mspieces/piece.service';
import {HttpResponse} from '@angular/common/http';
import {ClientPagination} from '../bloquer-client/bloquer-client.component';
import {ITEMS_PER_PAGE} from '@config/pagination.constants';

declare var bootstrap: any;

@Component({
  selector: 'kyc-debloquer-client',
  imports: [RouterLink,
    CommonModule,
    FormsModule,
    RouterLink,
    NgbPagination,
    DatePipe,
    SubHeaderComponent],
  templateUrl: './debloquer-client.component.html',
  standalone: true,
  styleUrl: './debloquer-client.component.scss'
})
export class DebloquerClientComponent implements OnInit, OnDestroy {
  clients: IClient[] = [];
  valeursPieces: ValeurPieceWithUrlDTO[] = [];
  isLoading = false;
  totalItems = 0;
  page = 1; // Page actuelle (1-indexed pour NgbPagination)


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

  protected selectedClient: IClient | null = null;
  public readonly StatutEnum = Statut; // Exposer l'enum au template

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<void>(); // Pour gérer le debounce des recherches

  constructor(private clientService: ClientService,private pieceService: PieceService,private router: Router) {}

  ngOnInit(): void {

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
  }

  loadClients(): void {
    this.isLoading = true;

    // Appliquer les filtres à l'objet de requête
    this.request['nom.contains'] = this.filter.nomPrenom;
    this.request['prenom.contains'] = this.filter.nomPrenom; // Appliquer le même filtre sur le prénom
    this.request['email.contains'] = this.filter.email;
    this.request['statut.equals'] = Statut.Inactif; // N'envoyer le statut que s'il est sélectionné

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

  // Gérer le changement de page de NgbPagination
  loadPage(page: number): void {
    if (page !== this.page) {
      this.page = page;
      this.request.page = this.page - 1; // Convertir en 0-indexed pour le backend
      this.loadClients();
    }
  }


  debloquerClient(): void {
    // Optionnel: Vérifiez si selectedClient existe avant de continuer
    if (!this.selectedClient || this.selectedClient.id === undefined) {
      console.error("Client non sélectionné ou ID manquant.");
      // Vous pourriez afficher un message à l'utilisateur ici
      return;
    }
    // 1. Fermer la modale "Détails d'un client"
    const currentModalEl = document.getElementById('viewFieldModal');
    if (currentModalEl) {
      const modalInstance = bootstrap.Modal.getInstance(currentModalEl);
      if (modalInstance) {
        modalInstance.hide(); // Ferme la modale de détails
      }
    }
    const clientId = this.selectedClient.id; // L'opérateur '!' indique à TypeScript que c'est non-null
    console.log("débloque - ID Client:", clientId);

    this.isLoading = true; // Assurez-vous d'avoir une variable isLoading pour gérer l'état de chargement

    this.pieceService.getPiecesByClient(clientId).subscribe({ // Retirez le '!' après clientId ici s'il est déjà vérifié
      next: (res: ValeurPieceWithUrlDTO[]) => {
        this.valeursPieces = res ?? []; // Assurez-vous que this.valeursPieces est bien un tableau

        // --- DÉPLACER LA LOGIQUE DE NAVIGATION ICI ---
        if (this.valeursPieces.length > 0) {
          const typePiece = this.valeursPieces[0].typePiece;
          console.log("I am already there - Type de pièce:", typePiece);
          // Effectuez la navigation UNIQUEMENT APRÈS avoir obtenu les données
          this.router.navigate(['/kyc/admin/valider-deblocage', clientId, typePiece]);
        } else {
          console.warn("Aucune pièce trouvée pour le client, impossible de déterminer le type de pièce pour la navigation.");

        }
        // --- FIN DE LA LOGIQUE DÉPLACÉE ---
      },
      error: (err) => {
        console.error('Erreur lors du chargement des pièces du client :', err);
        this.isLoading = false; // Réinitialiser l'état de chargement en cas d'erreur
        // Gérer l'erreur, afficher un message d'échec à l'utilisateur
      },
      complete: () => {
        this.isLoading = false; // Réinitialiser l'état de chargement une fois la requête terminée
      }
    });
    // Les lignes ici s'exécutent AVANT la réponse du service, donc ne mettez pas de logique dépendante des données ici.
  }
  // Méthode pour déclencher la recherche avec debounce
  onSearchInputChange(): void {
    this.searchSubject.next();
  }

  onFilterStatusChange(): void {
    this.page = 1; // Réinitialiser la page lors du changement de statut
    this.loadClients();
  }


  // --- Logique pour les modales d'édition et suppression (adaptée de votre code utilisateur) ---

  openEditModal(client: IClient): void {
    this.selectedClient = { ...client }; // Cloner l'utilisateur sélectionné
    const modalEl = document.getElementById('editClientModal'); // Assurez-vous d'avoir cet ID dans votre HTML
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }
  openDebloquerModal(client: IClient): void {
    this.selectedClient = { ...client }; // Cloner l'utilisateur sélectionné
    const modalEl = document.getElementById('viewFieldModal'); // Assurez-vous d'avoir cet ID dans votre HTML
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }
  viewDetails(client: IClient): void {
    // Cloner le client sélectionné
    this.selectedClient = { ...client };
    this.isLoading = true;

    this.pieceService.getPiecesByClient(this.selectedClient.id).subscribe({
      next: (res: ValeurPieceWithUrlDTO[]) => {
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
  }

  protected readonly ITEMS_PER_PAGE = ITEMS_PER_PAGE;
}
