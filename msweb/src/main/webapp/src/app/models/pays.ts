import {Devise} from '@models/devise';
import {Groupe} from '@models/groupe';


export interface Pays {
  id: number;
  nom: string;
  devise: Devise;
  groupe: Groupe;
}
