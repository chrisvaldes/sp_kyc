import { Groupe } from '@models/groupe';
import { Profil } from '@models/profil';
import {Service} from '@models/service';
import {Duree} from '@models/duree';
import {Natureclient} from '@models/natureclient';

export interface ProfilConfig {
  id: number;
  nbrMaxOperation: number;
  montantMaxCumule: number;
  montantMaxParOperation: number;
  duree: Duree;
  service: Service;
  groupe: Groupe;
  profil: Profil;
  natureClient:Natureclient;
  typeOperationId: number;

}
