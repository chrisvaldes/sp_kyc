import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { Transaction } from '@models/transaction';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
 
  private apiUrl = "";

  private apiUrlUser = "";

  constructor(private http: HttpClient, private applicationConfigService : ApplicationConfigService) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/transaction', 'spkycmstransaction')
  }

  listerTransaction(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl);
  }
  

 
}
