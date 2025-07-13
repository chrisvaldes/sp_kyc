import {ChampDTO} from '@models/champDTO';
import {subscriptionLogsToBeFn} from 'rxjs/internal/testing/TestScheduler';

export class ValeurChamp {
  id?: number;
  name: string;
  valeur: string;
  idClient: number;

  champ: ChampDTO;

  constructor(
    id: number | undefined,
    name: string,
    valeur: string,
    idClient: number,
    champ: ChampDTO
  ) {
    this.id = id;
    this.name = name;
    this.valeur = valeur;
    this.champ = champ;
    this.idClient=idClient
  }
}

