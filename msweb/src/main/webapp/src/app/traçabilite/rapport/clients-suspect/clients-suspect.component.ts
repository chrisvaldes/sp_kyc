import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router'; 
import { ITransaction, Transaction } from '@models/transaction';
import { TransactionCumul } from '@models/transactionCumul'; 
import { TransactionService } from '@services/msTransaction/transaction.service';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';

@Component({
  selector: 'kyc-clients-suspect',
  imports: [RouterLink, SubHeaderComponent, ReactiveFormsModule],
  templateUrl: './clients-suspect.component.html',
  standalone: true,
  styleUrl: './clients-suspect.component.scss'
})
export class ClientsSuspectComponent {

  
  fb = inject(FormBuilder);
  transactionService = inject(TransactionService); 
  transactionCumuls: TransactionCumul[] = [];
  transactionsClient: ITransaction[] = [];
  isDestinataire: boolean = false;
  nomClient: string = "";
  isLoading = false;


  formData = this.fb.group({
    valeur: [0, Validators.required],
    montant: [0, Validators.required],
  })

  consulter(clientTransaction: number) {
    this.isLoading = true
    console.log("client : ", clientTransaction);
    this.transactionService.getTransactionByNumeroCNI(clientTransaction).subscribe({
      next: (transactions) => {
        this.transactionsClient = transactions;
        if (this.transactionsClient.length > 0) {
          this.nomClient = this.transactionsClient[0].client?.nom || '';
          console.log("transaction : ", this.transactionsClient[0]);
          
          console.log("nom client : ", this.nomClient);
        } else {
          this.nomClient = '';
        }
        console.log("transaction : ", transactions);
        this.isLoading = false;
      }, error: (err) => {
        console.log("Erreur lors de la récupération des transactions du client : ", clientTransaction, err);

      }
    })
  }

  recherche() {

    this.isLoading = true;

    const valeur = Number(this.formData.get('valeur')?.value);
    const montant = Number(this.formData.get('montant')?.value);

    if (!montant || montant < 1) {
      console.log("Montant invalide");
      return;
    }

    switch (valeur) {
      case 0:
        this.isDestinataire = false;
        this.transactionService.loadClientsWithHighAmount(montant).subscribe({
          next: (data) => {
            this.transactionCumuls = data;
            this.isLoading = false;
          },
          error: (err) => console.error('Erreur:', err)
        });
        break;
      case 1:
        this.isDestinataire = false;
        this.transactionService.loadClientsWithHighCumulativeAmount(montant).subscribe({
          next: (data) => {
            this.transactionCumuls = data;
            this.isLoading = false;

          },
          error: (err) => console.error('Erreur:', err)
        });
        break;
      case 2:
        this.isDestinataire = false;
        this.transactionService.loadClientsWithManyReceivers(montant).subscribe({
          next: (data) => {
            this.transactionCumuls = data;
            this.isLoading = false;

          },
          error: (err) => console.error('Erreur:', err)
        });
        break;

      default:
        this.isDestinataire = true;
        this.transactionService.loadClientsWithManySenders(montant).subscribe({
          next: (data) => {
            this.transactionCumuls = data;
            this.isLoading = false;
          },
          error: (err) => console.error('Erreur:', err)
        });
        break;
    }
  }



}
