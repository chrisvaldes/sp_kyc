import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ForgotPasswordService } from '@core/auth/forgot-password.service';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import { ToastrService } from 'ngx-toastr';

declare var bootstrap: any;

@Component({
  selector: 'kyc-forgot-password',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, ToastSuccessComponent],
  templateUrl: './forgot-password.component.html',
  standalone: true,
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent implements AfterViewInit, OnInit {
  forgotPasswordForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  otpFromUrl = '';
  private toastr = inject(ToastrService);


  constructor(
    private fb: FormBuilder,
    private forgotPasswordService: ForgotPasswordService,
    private router: Router,
    private route: ActivatedRoute,
    // private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
    this.otpFromUrl = this.route.snapshot.queryParamMap.get('otp') || '';
  }

  onSubmit(): void {
    const email = this.forgotPasswordForm.value.email;

    this.forgotPasswordService.demanderReinitialisation(email).subscribe({
      next: () => {
        this.toastr.info('Lien de reinitialisation envoyé avec succès. Veuillez consulter votre boite mail');
      },
      error: () => {
        this.toastr.error('Une erreur est survenue.');
      }
    });
  }

  ngAfterViewInit(): void {
    if ((window as any).initLegacyLoginScripts) {
      (window as any).initLegacyLoginScripts();
    }
  }

  showSuccessToast() {
    const toastEl = document.getElementById('successToast');
    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toast.show();
    }
  }
}
