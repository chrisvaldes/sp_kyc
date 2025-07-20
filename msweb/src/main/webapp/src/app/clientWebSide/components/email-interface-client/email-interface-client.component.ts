import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormDataService } from 'app/clientWebSide/service/form-data.service';
import { ToastComponent } from '@shared/toasts/toast/toast.component'; 
import { SharedEmailDataService } from '@services/SharedEmailData/shared-email-data.service';

declare var bootstrap: any;

@Component({
  selector: 'kyc-email-interface-client',
  imports: [ReactiveFormsModule, RouterLink, ToastComponent],
  templateUrl: './email-interface-client.component.html',
  styleUrl: './email-interface-client.component.scss'
})
export class EmailInterfaceClientComponent implements AfterViewInit, OnInit {

  @ViewChild('emailSucces', { static: true })
  emailSucces!: ToastComponent;
  isLoading: boolean = false;
  forgotPasswordForm!: FormGroup;
  sharedEmail = inject(SharedEmailDataService);


  private toastr = inject(ToastrService);


  constructor(
    private router: Router,
    private fb: FormBuilder,
    private checkEmail: FormDataService,
  ) { }

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {

    this.isLoading = true
    const email = this.forgotPasswordForm.value.email;

    this.checkEmail.checkEmail(email).subscribe({
      next: () => {
        this.sharedEmail.setEmail(email);
        console.log("email : ", email);
        this.router.navigate(['/continuer-processus']);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false
        this.toastr.error('Une erreur est survenue.');
      }
    });
  }

  ngAfterViewInit(): void {
    if ((window as any).initLegacyLoginScripts) {
      (window as any).initLegacyLoginScripts();
    }
  }


}
