import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Client } from '@models/client';
import { Devise } from '@models/devise';
import { Transaction } from '@models/transaction';
import { DeviseService } from '@services/configuration/devise.service';
import { TransactionService } from '@services/msTransaction/transaction.service';

@Component({
  selector: 'kyc-liste-transaction',
  imports: [CommonModule],
  templateUrl: './liste-transaction.component.html',
  standalone: true,
  styleUrl: './liste-transaction.component.scss'
})
export class ListeTransactionComponent implements OnInit {

  private transactionService = inject(TransactionService);
  private deviceService = inject(DeviseService);
  public listeTransactions: Transaction[] = [];
  public transaction: Transaction | null = null;
  public recepteur : Client = {} as Client;
  public expediteur : Client = {} as Client;
  public devise : Devise = {} as Devise;
  isLoading : boolean = false;


  ngOnInit(): void {
    this.listeTransaction();
  }


  public listeTransaction(): void {
    this.isLoading = true
    this.transactionService.getTransactions().subscribe({
      next: (transaction) => {
        this.listeTransactions = transaction;
        this.listeTransaction();
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Erreur lors du chargement client : ", err);
        this.isLoading = false;
      }
    })
  }

  voirDetail(transaction: Transaction): void {
    // Appel pour le destinateur
    this.transactionService.getClientByNumero(Number(transaction.destinateur)).subscribe({
      next: (recepteur) => {
        this.recepteur = recepteur;
        console.log("Récepteur :", this.recepteur);
      },
      error: (err) => {
        console.error("Erreur lors de la récupération du récepteur :", err);
      }
    });

    // Appel pour l'expéditeur
    this.transactionService.getClientByNumeroCNI(Number(transaction.expediteur)).subscribe({
      next: (expediteur) => {
        this.expediteur = expediteur;
        console.log("Expéditeur :", this.expediteur);
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de l'expéditeur :", err);
      }
    });

    // Appel pour la devise
    this.deviceService.getById(Number(transaction.devise)).subscribe({
      next: (devise) => {
        this.devise = devise;
        console.log("devise :", this.devise);
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de l'expéditeur :", err);
      }
    });

    this.transaction = transaction;
  }

}
