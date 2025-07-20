import {Application} from '@models/application';

export class Service {
  id?: number; // En TypeScript, on utilise 'number' pour Long. Le '?' indique que la propriété est optionnelle.
  nom?: string; // String devient 'string' en TypeScript.
  jeton?: string;
  application?: Application; // Si tu as une classe Application en TypeScript, utilise-la. Sinon, tu peux utiliser 'any' ou créer une classe plus précise.

  constructor(id?: number, nom?: string, jeton?: string, application?: Application) {
    this.id = id;
    this.nom = nom;
    this.jeton = jeton;
    this.application = application;
  }
}
