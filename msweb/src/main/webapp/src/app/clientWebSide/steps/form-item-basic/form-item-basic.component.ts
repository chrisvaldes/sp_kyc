import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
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

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService
  ) { }

  ngOnInit() {
    const data = this.formDataService.getStep1();
    this.form = this.fb.group({
      nom: [data?.nom || '', Validators.required],
      prenom: [data?.prenom || '', Validators.required],
      dateNaissance: [data?.dateNaissance || '', Validators.required],
      email: [data?.email || '', [Validators.required, Validators.email]],
      telephone: [data?.telephone || '', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(9), Validators.maxLength(10)]],
      // indicatif: [data?.indicatif || '+237', Validators.required]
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