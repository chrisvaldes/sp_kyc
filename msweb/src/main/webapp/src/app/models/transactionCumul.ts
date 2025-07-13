import { ITransaction, Transaction } from "./transaction";

export interface ITransactionCumul {
  id : number;
  transactionDto: ITransaction;
  montantCumul: number; 
}

export class TransactionCumul implements ITransactionCumul {
 
  constructor(
    public id : number,
    public transactionDto: ITransaction, 
    public montantCumul: number
  ) { }
}