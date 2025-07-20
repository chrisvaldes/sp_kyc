import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModalBlacklisterComponent } from '@shared/modal/modal-blacklister/modal-blacklister.component';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';

@Component({
  selector: 'kyc-blacklist-interne',
  imports: [SubHeaderComponent, ModalBlacklisterComponent, ToastSuccessComponent],
  templateUrl: './blacklist-interne.component.html',
  styleUrl: './blacklist-interne.component.scss'
})
export class BlacklistInterneComponent {

}
