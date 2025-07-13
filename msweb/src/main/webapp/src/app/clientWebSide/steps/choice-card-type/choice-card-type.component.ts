import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormDataService } from 'app/clientWebSide/service/form-data.service';

@Component({
  selector: 'kyc-choice-card-type',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './choice-card-type.component.html',
  styleUrls: ['./choice-card-type.component.scss']
})
export class ChoiceCardTypeComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      typePiece: ['', Validators.required]
    });
  }

  // Appelé lorsqu'un type est cliqué
  setTypePiece(type: string) {
    this.form.get('typePiece')?.setValue(type);
    console.log("Type de pièce sélectionné :", type);
  }

  // Appelé lorsqu'on clique sur "Continuer"
  continuer() {
    const typePiece = this.form.get('typePiece')?.value;
    console.log("type de piece ", typePiece);
    
    if (typePiece) {
      this.formDataService.setStep2({ typePiece });
      this.router.navigate(['/client/form-step/step-3']);
    } else {
      console.warn('Aucun type de pièce sélectionné');
    }
  }

  retour() {
    this.router.navigate(['/client/form-step/step-1']);
  }
}
