import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Alerte, IAlerte } from '@models/alerte';
import { AlerteService } from '@services/msTransaction/alerte.service';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';

@Component({
  selector: 'kyc-alerte',
  imports: [SubHeaderComponent, CommonModule],
  templateUrl: './alerte.component.html',
  styleUrl: './alerte.component.scss'
})
export class AlerteComponent implements OnInit {


  alerteService = inject(AlerteService);
  isLoading = false;
  alertes: IAlerte[] = [];
  nombreNonLues = 0;

  ngOnInit(): void {
    this.listeAlertes();

  }


  public listeAlertes() {
    this.isLoading = true;
    this.alerteService.getAlertes().subscribe({
      next: (alertes) => {
        this.alertes = alertes;
        this.isLoading = false;

        const nonLues = alertes.filter(a => !a.lue).length;
        this.nombreNonLues = nonLues;

        this.alerteService.rafraichirNombreAlertesNonLues(); // <-- mise à jour
      },
      error: (err) => {
        console.log("erreur : ", err);
      }
    });
  }

  marquerCommeLue(alerte: Alerte) {
    if (alerte.lue) return;
    this.alerteService.marquerCommeLue(alerte.id).subscribe(() => {
      this.listeAlertes(); // cette méthode mettra à jour aussi le compteur
    });
  }

  marquerToutesCommeLues() {
    this.alerteService.marquerToutCommeLues().subscribe(() => {
      this.listeAlertes(); // mise à jour globale
    });
  }


  trackById(index: number, item: IAlerte): number {
    return item.id;
  }

}
