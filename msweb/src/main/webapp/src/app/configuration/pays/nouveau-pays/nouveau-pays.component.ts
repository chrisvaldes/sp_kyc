import { Component, OnInit } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { FormsModule } from '@angular/forms';
import { PaysService } from '@services/configuration/pays.service';
import { Devise } from '@models/devise';
import { Groupe } from '@models/groupe';
import { DeviseService } from '@services/configuration/devise.service';
import { GroupeService } from '@services/configuration/groupe.service';
import {Pays} from '@models/pays';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouveau-pays',
  standalone: true,
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent, FormsModule],
  templateUrl: './nouveau-pays.component.html',
  styleUrls: ['./nouveau-pays.component.scss']
})
export class NouveauPaysComponent implements OnInit {

  paysList: Pays[] = [];
  isLoadingPays = false;
  nouveauPays: { nom: string; devise: { id: number }; groupe: { id: number } } = {
    nom: '',
    devise: { id: 0  },
    groupe: { id: 0 }
  };
  devises: Devise[] = [];
  groupes: Groupe[] = [];
  isLoadingDevises = false;
  isLoadingGroupes = false;

  constructor(
    private paysService: PaysService,
    private deviseService: DeviseService,
    private groupeService: GroupeService,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.getDevises();
    this.getGroupes();
  }

  creer(): void {
    this.isLoadingPays = true;
    this.paysService.creer(this.nouveauPays).subscribe({
      next: (createdPays) => {
        this.nouveauPays = {
          nom: '',
          devise: { id: 0 },
          groupe: { id: 0 }
        };
        this.paysList.push(createdPays);
        this.isLoadingPays = false;
        this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-pays']);
        }, 2000);
      },
      error: (err) => {
        console.error('Erreur lors de la création du pays :', err);
        this.isLoadingPays = false;
      }
    });
  }

  private getDevises() {
    this.isLoadingDevises = true;
    this.deviseService.lister().subscribe({
      next: (data) => {
        this.devises = data;
        this.isLoadingDevises = false;
        console.log(this.devises);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des devises :', err);
        this.isLoadingDevises = false;
      }
    });
  }

  private getGroupes() {
    this.isLoadingGroupes = true;
    this.groupeService.lister().subscribe({
      next: (data) => {
        this.groupes = data;
        this.isLoadingGroupes = false;
        console.log(this.groupes);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des groupes :', err);
        this.isLoadingGroupes = false;
      }
    });
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

  //display erreur de mise à jour
  showFailedUpdateToast() {
    const toastEl = document.getElementById('dangerToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }

}
