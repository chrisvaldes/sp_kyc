import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModalBlacklisterComponent } from '@shared/modal/modal-blacklister/modal-blacklister.component';
import { ModalSupprimerComponent } from '@shared/modal/modal-supprimer/modal-supprimer.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component'; 

@Component({
  selector: 'kyc-liste-client',
  imports: [RouterLink, SubHeaderComponent, ModalBlacklisterComponent, ToastSuccessComponent],
  templateUrl: './liste-client.component.html',
  styleUrl: './liste-client.component.scss'
})
export class ListeClientComponent {

}
