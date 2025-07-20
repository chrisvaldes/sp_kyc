import {TypeChamp} from '@models/champDTO';
import {Service} from '@models/service';


// Interface pour l'entité Champ
export interface Champ {
  id?: number; // Optionnel si auto-généré
  nom: string;
  description?: string;
  type: TypeChamp;
  valeursEnum?: string[]; // Peut être null ou vide
  valeursBoolean?: string[]; // Peut être null ou vide
  service: Service; // Référence à l'ID du service (ou objet Service si relation complète)
  // Si tu veux représenter la relation ManyToOne avec l'objet Service :
  // service?: Service;
}
