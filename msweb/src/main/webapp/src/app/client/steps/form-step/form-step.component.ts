import { AfterViewInit, Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'kyc-form-step',
  imports: [RouterOutlet],
  templateUrl: './form-step.component.html',
  standalone: true,
  styleUrl: './form-step.component.scss'
})
export class FormStepComponent implements AfterViewInit {

  constructor(private router: Router) { }



  ngAfterViewInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateProgressBar(event.urlAfterRedirects);
    });

    if ((window as any).initLegacyScripts) {
      (window as any).initLegacyScripts();
    }


    // Restaure l'étape depuis le localStorage
    const savedStep = localStorage.getItem('currentStepUrl');
    if (savedStep) {
      this.updateProgressBar(savedStep);
    }

    // Sur navigation, met à jour l'étape + stocke dans localStorage
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateProgressBar(event.urlAfterRedirects);
      localStorage.setItem('currentStepUrl', event.urlAfterRedirects);
    });

    // Init scripts
    if ((window as any).initLegacyScripts) {
      (window as any).initLegacyScripts();
    }

  }

  updateProgressBar(url: string): void {
    const progress = document.querySelector(".progress") as HTMLElement;
    const steps = Array.from(document.querySelectorAll(".progress-step"));

    const stepMap: Record<string, number> = {
      "/kyc/admin/nouveau-client/step-1": 0,
      "/kyc/admin/nouveau-client/step-2": 1,
      "/kyc/admin/nouveau-client/step-4": 2
    };

    const currentStep = stepMap[url] ?? 0;

    steps.forEach((step, index) => {
      step.classList.toggle("progress-step-active", index <= currentStep);
    });

    if (progress) {
      progress.style.width = ((currentStep) / (steps.length - 1)) * 90 + "%";
    }
  }


}
