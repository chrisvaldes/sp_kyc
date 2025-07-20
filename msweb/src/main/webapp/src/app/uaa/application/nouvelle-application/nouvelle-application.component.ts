import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {ApplicationService} from '@services/msuaa/application-service.service';
import {ToastrService} from 'ngx-toastr';
import {Application} from '@models/application';
import {FormsModule} from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouvelle-application',
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent,FormsModule],
  templateUrl: './nouvelle-application.component.html',
  standalone: true,
  styleUrl: './nouvelle-application.component.scss'
})
export class NouvelleApplicationComponent {

  application: Application = new Application();
  private toastr = inject(ToastrService);


  constructor(
    private applicationService: ApplicationService,
    // private toastr: ToastrService,
  ) {}

  createApplication() {
    if (!this.application.nom || this.application.nom.trim() === '') {
      this.toastr.error('Le nom de l\'application est requis.', 'Erreur');
      return;
    }

    this.applicationService.create(this.application).subscribe({
      next: () => {
        this.showSuccessToast();
        this.application.nom=""
          },
      error: (error:any) => {
        let errorMsg = 'Erreur lors de la création de l\'application.';
        if (error?.error?.message) {
          errorMsg = error.error.message;
        }
        this.toastr.error(errorMsg, "Erreur lors de la creation de l\'application");
        console.error('Erreur création application :', error);
      }
    });
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
