import { dateTimestampProvider } from "rxjs/internal/scheduler/dateTimestampProvider";
import { Client } from "./client";
import { ITypeOperation } from "./typeOperation";

export interface ITransaction {
    id: number,

    montantTransaction?: number,

    reference ?: string,

    dateTransaction?: Date, // ou string si tu reçois un ISO timestamp

    expediteur?: number,

    typeTransaction?: ITypeOperation,

    soldeExpAvant?: number,

    soldeExpApres?: number,

    soldeDestAvant?: number,

    soldeDestApres?: number,

    nomDestinateur?: string,

    prenomDestinateur?: string,

    destinateur?: number,

    paysExpediteur?: string,

    paysDestinateur?: string,

    backOfficeId?: number,

    agenceTransaction?: string,

    devise?: string,

    score?: boolean,

    fraude?: boolean,

    isLocked?: boolean,

    client?: Client, // à typer explicitement
}


export class Transaction implements ITransaction {

    constructor(
        public id: number,

        public montantTransaction?: number,

        public reference ?: string,

        public dateTransaction?: Date, // ou string si tu reçois un ISO timestamp

        public expediteur?: number,

        public typeTransaction?: ITypeOperation,

        public soldeExpAvant?: number,

        public soldeExpApres?: number,

        public soldeDestAvant?: number,

        public soldeDestApres?: number,

        public nomDestinateur?: string,

        public prenomDestinateur?: string,

        public destinateur?: number,

        public paysExpediteur?: string,

        public paysDestinateur?: string,

        public backOfficeId?: number,

        public agenceTransaction?: string,

        public devise?: string,

        public score?: boolean,

        public fraude?: boolean,

        public isLocked?: boolean,

        public client?: Client, // à typer explicitement
    ) { }
}
