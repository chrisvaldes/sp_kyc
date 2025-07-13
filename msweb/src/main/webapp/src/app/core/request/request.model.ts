import {Role} from '@core/auth/Utilisateur.model';

export interface Pagination {
  page?: number;
  size?: number;
  sort?: string[];
}

export interface UtilisateurPagination extends Pagination{
  "nom.contains"?:string,
  "prenom.contains"?:string,
  "role.equals"?:Role,
}

export interface transactionPagination extends Pagination{
  "nom.contains"?:string,
  "prenom.contains"?:string,
  "date.equals"?:string,
  "typeTransaction.contains"?:string
}

export interface PaysPagination extends Pagination{
  "nom.contains"?:string,
  // "devise.equals"?:string,
  // "groupe.equals"?:string,
}
