import { Service } from "./service";


export interface ITypeOperation {
    id: number;

    nom : string;

    code : number;

    service : Service;

    limitableByConformity : boolean;
}


export class TypeOperationDTO implements ITypeOperation {

    constructor(
        public id: number,
        public service: Service,
        public nom : string ,
        public code : number ,
        public limitableByConformity  : boolean,
    ) { }

}