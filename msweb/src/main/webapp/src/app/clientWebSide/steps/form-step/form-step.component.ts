import { AfterViewInit, Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'kyc-form-step',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './form-step.component.html',
  styleUrl: './form-step.component.scss'
})
export class FormStepComponent implements AfterViewInit {

  private stepMap: Record<string, number> = {
    "/client/form-step/step-1": 0,
    "/client/form-step/step-2": 1,
    "/client/form-step/step-3": 2,
    "/client/form-step/step-4": 3
  };

  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    const savedStep = localStorage.getItem('currentStepUrl');
    if (savedStep) {
      this.updateProgressBar(savedStep);
    }

    // ✅ Regroupe en une seule souscription
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateProgressBar(event.urlAfterRedirects);
      localStorage.setItem('currentStepUrl', event.urlAfterRedirects);
    });

    // Init scripts éventuels
    if ((window as any).initLegacyScripts) {
      (window as any).initLegacyScripts();
    }
  }

  updateProgressBar(url: string): void {
  const progress = document.querySelector(".progress") as HTMLElement;
  const steps = Array.from(document.querySelectorAll(".progress-step"));

  const currentStep = this.stepMap[url] ?? 0;

  if (steps.length === 0 || !progress) return; 

  // Active les cercles
  steps.forEach((step, index) => {
    step.classList.toggle("progress-step-active", index <= currentStep);
  });

  // ⚠️ largeur en % entre les cercles, PAS sur 100%
  const percent = (currentStep / (steps.length - 1)) * 100;
  progress.style.width = `${percent}%`;
}

}
