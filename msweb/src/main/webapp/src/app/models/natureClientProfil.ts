export interface INatureClientProfil {
    id : number;
    idnatureClient : number;
    idProfil : number;

}

export class NatureClientProfil implements INatureClientProfil{
    constructor(
        public id : number,
        public idnatureClient : number,
        public idProfil : number,
    ){}
}