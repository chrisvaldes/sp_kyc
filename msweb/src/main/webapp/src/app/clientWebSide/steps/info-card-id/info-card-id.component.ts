import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormDataService } from 'app/clientWebSide/service/form-data.service';
import flatpickr from 'flatpickr';

@Component({
  selector: 'kyc-info-card-id',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './info-card-id.component.html',
  styleUrl: './info-card-id.component.scss'
})
export class InfoCardIdComponent implements AfterViewInit, OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private formDataService: FormDataService,
    private router: Router
  ) { }

  ngOnInit() {
    const data = this.formDataService.getStep3();
    this.form = this.fb.group({
      numeroPiece: [data?.numeroPiece || '', Validators.required],
      dateDelivrance: [data?.dateDelivrance || '', Validators.required],
      dateExpiration: [data?.dateExpiration || '', Validators.required],
      lieuNaissance: [data?.lieuNaissance || '', Validators.required]
    });
  }
  enregistrer() {

    console.log(this.formDataService.getAllData());
    // Appel API ici si nécessaire

  }

  continuer() {
    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    if (this.form.valid) {
      console.log("data : ", this.form.value);
      this.formDataService.setStep3(this.form.value);
      this.router.navigate(['/client/form-step/step-4']);
    }
  }

  retour() {
    this.router.navigate(['/client/form-step/step-2']);
  }


  markAllFieldsAsTouched(): void {
    Object.keys(this.form.controls).forEach(field => {
      const control = this.form.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  ngAfterViewInit(): void {
    flatpickr("#date", {
      dateFormat: "d/m/Y",
      allowInput: true
    });
  }
}
