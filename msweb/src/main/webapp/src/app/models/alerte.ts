export interface IAlerte {
    
    id : number;

    reference : string;

    raison : string;

    date : Date;

    lue : boolean;

}

export class Alerte implements IAlerte{
    constructor (
        public id : number,
        public reference : string,
        public raison : string,
        public date : Date,
        public lue : boolean 
    ){} 
}