import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SharedEmailDataService } from '@services/SharedEmailData/shared-email-data.service';
import { FormDataService } from 'app/clientWebSide/service/form-data.service';
// import { FormDataService } from 'app/clientWebSide/service/form-data.service';


@Component({
  selector: 'kyc-form-item-basic',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-item-basic.component.html',
  styleUrl: './form-item-basic.component.scss'
})
export class FormItemBasicComponent implements OnInit {
  form!: FormGroup;
  sharedEmail = inject(SharedEmailDataService);
  email !: string;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService
  ) { }

 ngOnInit() {
  const storedEmail = this.sharedEmail.getEmail();
  this.email = storedEmail;
  console.log("reçu : ", this.email);
  
  console.log('Email chargé depuis localStorage :', this.email);

  this.form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    dateNaissance: ['', Validators.required],
    email: [this.email, [Validators.required, Validators.email]],
    telephone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
  });
}


  continuer() {
    console.log("Form soumis avec succès !");
    console.log("data : ", this.form.value);



    if (this.form.invalid) {
      this.markAllFieldsAsTouched();  
      return;
    }

    if (this.form.valid) {

      this.formDataService.setStep1(this.form.value);
      this.router.navigate(['/client/form-step/step-2']);
    } else {
      console.log("Formulaire invalide", this.form.errors);
    }
  }


  markAllFieldsAsTouched(): void {
    Object.keys(this.form.controls).forEach(field => {
      const control = this.form.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

}