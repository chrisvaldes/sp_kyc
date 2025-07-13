import { Duree } from '@models/duree';
import { Service } from '@models/service';
import { Groupe } from '@models/groupe';
import { Profil } from '@models/profil';
import { Natureclient } from '@models/natureclient';
import { TypeOperationDTO } from '@models/typeOperation';

export class Profilconfigresponsedto {
  id!: number;
  nbrMaxOperation!: number;
  montantMaxCumule!: number;
  montantMaxParOperation!: number;
  duree!: Duree;
  service!: Service;
  groupe!: Groupe;
  profil!: Profil;
  natureClient!: Natureclient;
  typeOperation!: TypeOperationDTO;
}
