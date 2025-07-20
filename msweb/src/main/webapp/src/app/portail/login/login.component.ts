import {AfterViewInit, Component, inject, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthServerProvider} from '@core/auth/auth-jwt.service';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {LoginRequest} from '@models/loginRequest';
import {Role, Utilisateur} from '@core/auth/Utilisateur.model';
import {ToastSuccessComponent} from '@shared/toasts/toast-success/toast-success.component';
import {ModalSupprimerComponent} from '@shared/modal/modal-supprimer/modal-supprimer.component';
import {ToastrService} from 'ngx-toastr';
declare var bootstrap: any;
@Component({
  selector: 'kyc-login',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, ToastSuccessComponent, ],
  templateUrl: './login.component.html',
  standalone: true,
  styleUrl: './login.component.scss'
})
export class LoginComponent implements AfterViewInit,OnInit{
  public loginForm: FormGroup;
  isLoading : boolean = false;
  error: string | null = null;
  currentUser: Utilisateur | null = null;
  private toastr = inject(ToastrService);



  constructor(
    private router: Router,
    private authService: AuthServerProvider,
    private fb: FormBuilder,
    // private toastr: ToastrService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
    });
  }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    if (!this.authService.isAuthenticated$) {
      this.router.navigate(['/login']);
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.error = null;

    const loginRequest = new LoginRequest(
      this.loginForm.value.email,
      this.loginForm.value.motDePasse,
      this.loginForm.value.rememberMe
    );

    this.authService.login(loginRequest).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        if (response && this.currentUser?.role === Role.BACKOFFICE) {
          this.toastr.success('Connexion réussie', 'Succès');
          setTimeout(() => {
            this.router.navigate(['kyc/admin/bloquer-client']);
          }, 1000);

        } else if (this.currentUser?.role === Role.ADMIN) {
          this.toastr.success('Connexion réussie', 'Succès');
          setTimeout(() => {
            // this.router.navigate(['kyc/admin/liste-utilisateurs']);
            this.router.navigate(['kyc/admin/dashboard']);
          }, 1000);

        } else {
          this.error = "Identifiants incorrects";
          this.toastr.error(this.error, 'Erreur');
        }
      },
      error: (err) => {
        this.error ="Identifiants incorrects.";

   this.isLoading = false;
      this.error =  "Identifiants incorrects.";
 this.toastr.error('Identifiants incorrectes');
   console.error(err);
  },
    });
  }

  createpassword(inputId: string, button: any) {
    const input = document.getElementById(inputId) as HTMLInputElement;
    const icon = button.querySelector('i');

    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('ri-eye-off-line');
      icon.classList.add('ri-eye-line');
    } else {
      input.type = 'password';
      icon.classList.remove('ri-eye-line');
      icon.classList.add('ri-eye-off-line');
    }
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
