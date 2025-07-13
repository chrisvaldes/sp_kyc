import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ValidatorFn, AbstractControl } from '@angular/forms'; // Importez AbstractControl et ValidatorFn
import { CommonModule } from '@angular/common';
// import { FlatpickrDirective } from '../../../directives/flatpickr.directive'; // Plus nécessaire si on n'utilise plus Flatpickr
import { Subject } from 'rxjs';
import { FormDataService } from '@services/form-data.service';
import { ToastrService } from 'ngx-toastr';
import { takeUntil } from 'rxjs/operators';

// Fonction de validation personnalisée pour comparer les dates
export const dateRangeValidator: ValidatorFn = (control: AbstractControl): { [key: string]: boolean } | null => {
  const dateDelivrance = control.get('dateDelivrance')?.value;
  const dateExpiration = control.get('dateExpiration')?.value;

  if (!dateDelivrance || !dateExpiration) {
    // Si l'une des dates n'est pas renseignée, la validation sera gérée par Validators.required sur les champs individuels.
    return null;
  }

  // Convertir les dates en objets Date pour la comparaison
  const dDelivrance = new Date(dateDelivrance);
  const dExpiration = new Date(dateExpiration);

  // Comparer les dates
  if (dExpiration <= dDelivrance) {
    // Si la date d'expiration est égale ou antérieure à la date de délivrance
    return { 'dateInvalid': true }; // Retourne une erreur
  }
  return null; // Pas d'erreur
};


@Component({
  selector: 'kyc-choice-card-type',
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // Supprimez FlatpickrDirective si vous ne l'utilisez plus du tout
  templateUrl: './choice-card-type.component.html',
  standalone: true,
  styleUrl: './choice-card-type.component.scss'
})
export class ChoiceCardTypeComponent implements OnInit,OnDestroy{
  step2Form: FormGroup;
  private unsubscribe$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private formDataService: FormDataService,
    private toastr: ToastrService
  ) {
    this.step2Form = this.fb.group({
      typePieceIdentite: ['', Validators.required],
        numeroPieceIdentite: ['', [
          Validators.required,
          Validators.minLength(9), // Minimum 9 chiffres si requis, sinon retirez-le
          Validators.maxLength(9)  // Maximum 9 chiffres
        ]],
      dateDelivrance: ['', Validators.required],
      dateExpiration: ['', Validators.required],
    }, { validators: dateRangeValidator }); // Applique la validation personnalisée au FormGroup
  }

  ngOnInit(): void {
    this.formDataService.currentFormData.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(data => {
      // Pour s'assurer que les dates sont dans un format compatible avec l'input type="date"
      // (YYYY-MM-DD), si elles viennent d'un autre format
      const formattedDateDelivrance = data.dateDelivrance ? new Date(data.dateDelivrance).toISOString().split('T')[0] : '';
      const formattedDateExpiration = data.dateExpiration ? new Date(data.dateExpiration).toISOString().split('T')[0] : '';

      this.step2Form.patchValue({
        typePieceIdentite: data.typePieceIdentite,
        numeroPieceIdentite: data.numeroPieceIdentite,
        dateDelivrance: formattedDateDelivrance,
        dateExpiration: formattedDateExpiration,
      }, { emitEvent: false });
    });

    this.step2Form.valueChanges.pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(values => {
      this.formDataService.updateFormData(values);
    });
  }

  // La méthode onDateChange est toujours utile pour récupérer la valeur de l'input type="date"
  onDateChange(event: Event, controlName: string): void {
    const inputElement = event.target as HTMLInputElement;
    const selectedDate = inputElement.value; // La valeur est au format YYYY-MM-DD
    console.log(`Date sélectionnée pour ${controlName}: ${selectedDate}`);

    this.step2Form.get(controlName)?.setValue(selectedDate);
    // Comme la validation est au niveau du FormGroup, il est bon de déclencher une revalidation
    this.step2Form.updateValueAndValidity();
  }

  prevStep(): void {
    this.router.navigate(['/kyc/admin/nouveau-client/step-1']);
  }

  nextStep(): void {
    // Vérifie la validité du formulaire (incluant la validation des dates)
    if (this.step2Form.invalid) {
      this.step2Form.markAllAsTouched();
      // Affiche un message d'erreur générique ou spécifique pour les dates
      if (this.step2Form.errors?.['dateInvalid']) {
        this.toastr.error('La date d\'expiration doit être postérieure à la date de délivrance.', 'Validation échouée');
      } else {
        this.toastr.error('Veuillez remplir tous les champs obligatoires de l\'étape 2.', 'Validation échouée');
      }
      return;
    }
    this.router.navigate(['/kyc/admin/nouveau-client/step-4']);
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  // La méthode isInvalid doit être mise à jour pour gérer l'erreur de date au niveau du FormGroup
  isInvalid(controlName: string): boolean | undefined {
    const control = this.step2Form.get(controlName);
    const formGroupInvalid = this.step2Form.errors?.['dateInvalid'] && (controlName === 'dateDelivrance' || controlName === 'dateExpiration');

    return (control?.invalid && (control?.dirty || control?.touched)) || formGroupInvalid;
  }
}
