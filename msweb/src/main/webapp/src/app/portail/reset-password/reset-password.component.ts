import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ForgotPasswordService } from '@core/auth/forgot-password.service';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {ToastrService} from 'ngx-toastr';

declare var bootstrap: any;

@Component({
  selector: 'kyc-reset-password',
  imports: [RouterLink, ReactiveFormsModule, ToastSuccessComponent],
  templateUrl: './reset-password.component.html',
  standalone: true,
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent implements AfterViewInit, OnInit {
  form!: FormGroup;
  otp: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  private toastr = inject(ToastrService);


  constructor(
    private fb: FormBuilder,
    private forgotPasswordService: ForgotPasswordService,
    private router: Router,
    private route: ActivatedRoute,
    // private toastr:ToastrService
  ) {}

  ngOnInit(): void {
    this.otp = this.route.snapshot.queryParamMap.get('otp') || '';
    this.form = this.fb.group({
      motDePasse: ['', [Validators.required]],
      confirmerMotDePasse: ['', [Validators.required]],
    }, { validators: this.passwordsMatchValidator });
  }

  // Vérification de la correspondance des mots de passe
  passwordsMatchValidator(form: FormGroup) {
    const password = form.get('motDePasse')?.value;
    const confirmPassword = form.get('confirmerMotDePasse')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const { motDePasse, confirmerMotDePasse } = this.form.value;

    this.forgotPasswordService
      .reinitialiserMotDePasse({ otp: this.otp, motDePasse, confirmerMotDePasse })
      .subscribe({
        next: () => {
          this.form.reset();
          this.toastr.success("Mot de passe reinitialise avec succes !")

          setTimeout(() => {
            this.router.navigate(['/']); // Redirige vers la page de connexion
          }, 2000);        },
        error: (err) => {
          console.error(err);
          alert("Erreur lors de la réinitialisation du mot de passe.");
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

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  ngAfterViewInit(): void {
    if ((window as any).initLegacyLoginScripts) {
      (window as any).initLegacyLoginScripts();
    }
  }
}
