export class Application {
  id: number;
  nom: string;
  clePrivee: string;
  publicKey: string;

  constructor(
    id: number = 0,
    nom: string = '',
    clePrivee: string = '',
    publicKey: string = ''
  ) {
    this.id = id;
    this.nom = nom;
    this.clePrivee = clePrivee;
    this.publicKey = publicKey;
  }
}
