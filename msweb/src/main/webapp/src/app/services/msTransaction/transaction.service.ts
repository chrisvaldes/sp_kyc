import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { Client, IClient } from '@models/client';
import { Profil } from '@models/profil';
import { ProfilConfig } from '@models/ProfilConfig';
import { ITransaction } from '@models/transaction';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Natureclient } from '@models/natureclient';
import { ITransactionCumul } from '@models/transactionCumul';

@Injectable({
   providedIn: 'root'
})
export class TransactionService {

   private apiUrl: string = "";
   private apiUrlClient: string = "";
   private apiUrlProfil: string = "";
   private apiUrlProfilConfig: string = "";
   private apiUrlNatureClient: string = "";

   constructor(
      private httpClient: HttpClient,
      private applicationConfigService: ApplicationConfigService
   ) {
      this.apiUrl = applicationConfigService.getEndpointFor("api/transaction", "spkycmstransaction");
      this.apiUrlClient = applicationConfigService.getEndpointFor("api/client", "spkycmsclient");
      this.apiUrlProfil = applicationConfigService.getEndpointFor("api/profil", "spkycmsconfig");
      this.apiUrlProfilConfig = applicationConfigService.getEndpointFor("/api/profilconfig", "spkycmsconfig");
      this.apiUrlNatureClient = applicationConfigService.getEndpointFor("/api/natureclient", "spkycmsconfig");
   }

   public saveTransaction(transaction: ITransaction, client: IClient): Observable<ITransaction> {
      const body = { transaction, client };

      return this.httpClient.post<ITransaction>(this.apiUrl, body, { responseType: 'text' as 'json' }).pipe(
         catchError((error: HttpErrorResponse) => {
            const errMsg = this.extractErrorMessage(error);
            return throwError(() => new Error(errMsg));
         })
      );

   }

   public getTransactions(): Observable<ITransaction[]> {
      return this.httpClient.get<ITransaction[]>(this.apiUrl);
   }

   public getClient(): Observable<IClient[]> {
      return this.httpClient.get<IClient[]>(this.apiUrlClient);
   }

   public getClientByNumeroCNI(numeroCNI: number): Observable<IClient> {
      return this.httpClient.get<IClient>(`${this.apiUrlClient}/by-cni/${numeroCNI}`);
   }

   public getClientProfil(idProfil: number): Observable<Profil> {
      return this.httpClient.get<Profil>(`${this.apiUrlProfil}/${idProfil}`);
   }

   public getClientProfilConfig(numeroCni: number): Observable<ProfilConfig> {
      console.log("numero de cni du client : ", numeroCni)
      return this.httpClient.get<ProfilConfig>(`${this.apiUrl}/clientProfilConfig/${numeroCni}`);
   }

   public getNatureClient(idnatureClient: number): Observable<Natureclient> {
      return this.httpClient.get<Natureclient>(`${this.apiUrlNatureClient}/${idnatureClient}`);
   }

   public getProfilConfigById(profilConfId: number, natureClientId: number): Observable<ProfilConfig> {
      return this.httpClient.get<ProfilConfig>(`${this.apiUrlProfilConfig}/${profilConfId}/${natureClientId}`);
   }

   public getClientByNumero(numero: number): Observable<Client> {
      return this.httpClient.get<Client>(`${this.apiUrlClient}/telephone/${numero}`);
   }


   private extractErrorMessage(error: HttpErrorResponse): string {
      if (error.error instanceof ErrorEvent) {
         // Erreur côté client (ex: problème réseau)
         return `Erreur client : ${error.error.message}`;
      } else if (typeof error.error === 'string') {
         // Le backend renvoie une chaîne de texte simple
         return error.error;
      } else if (error.error?.message) {
         // Le backend renvoie un objet contenant un champ "message"
         return error.error.message;
      } else {
         // Fallback
         return `Erreur serveur (${error.status})`;
      }
   }

   // GESTION DES RAPPORTS POUR CLIENTS SUSPECT
   loadClientsWithHighAmount(montant: number): Observable<ITransactionCumul[]> {
      return this.httpClient.get<ITransactionCumul[]>(`${this.apiUrl}/montantSup/${montant}`);
   }

   loadClientsWithManySenders(nombre: number): Observable<ITransactionCumul[]> {
      return this.httpClient.get<ITransactionCumul[]>(`${this.apiUrl}/nbrExpediteur/${nombre}`);
   }
   loadClientsWithManyReceivers(nombre: number): Observable<ITransactionCumul[]> {
      console.log("**** appel", nombre)
      return this.httpClient.get<ITransactionCumul[]>(`${this.apiUrl}/nbrDestinataire/${nombre}`);
   }
   loadClientsWithHighCumulativeAmount(montant: number): Observable<ITransactionCumul[]> {
      return this.httpClient.get<ITransactionCumul[]>(`${this.apiUrl}/montantCum/${montant}`);
   }

   public getTransactionByNumeroCNI(numeroCNI: number): Observable<ITransaction []> {
      return this.httpClient.get<ITransaction[]>(`${this.apiUrl}/numeroCni/${numeroCNI}`);
   }

}
