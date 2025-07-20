import {Component, OnInit, ViewChild} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { SubHeaderComponent } from '@shared/sub-header/sub-header.component';
import { ToastSuccessComponent } from '@shared/toasts/toast-success/toast-success.component';
import {  NatureclientService } from '@services/configuration/natureclient.service';
import { Service } from '@models/service';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Profil} from '@models/profil';
import {ProfilService} from '@services/configuration/profil.service';
import {ToastComponent} from '@shared/toasts/toast/toast.component';
import {Groupe} from '@models/groupe';
import {NgClass} from '@angular/common';
import {Observable} from 'rxjs';
import {Natureclient} from '@models/natureclient';

declare var bootstrap: any;

@Component({
  selector: 'kyc-nouvelle-nature-client',
  standalone: true,
  imports: [RouterLink, SubHeaderComponent, ToastSuccessComponent, FormsModule, ToastComponent, ReactiveFormsModule, NgClass],
  templateUrl: './nouvelle-nature-client.component.html',
  styleUrls: ['./nouvelle-nature-client.component.scss']
})
export class NouvelleNatureClientComponent implements OnInit {


  @ViewChild('timeOutToast', { static: true }) timeOutToast!: ToastComponent;
  @ViewChild('erreurCreationToast', { static: true }) erreurCreationToast!: ToastComponent;

  form!: FormGroup;

  natureClients: Natureclient[] = [];
  isLoadingNatureClient = false;
  nouvelleNatureClient: { id: number; nom: string } = {
    id: 0,
    nom: ''
  };

  // services: Service[] = [];
  // isLoadingService = false;
  //  profile !:  Profil;
  //
  // profils: Profil[] = [];
  // isLoadingProfil= false;

  constructor(
    private natureClientService: NatureclientService,
     private router: Router,
    // private profilService: ProfilService,
    private fb: FormBuilder

) {}

  ngOnInit(): void {
    // this.getServices();
    // this.getProfils();
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      nom: ['', [Validators.required, Validators.maxLength(50)]],
    });
  }

  markAllFieldsAsTouched(): void {
    this.form.markAllAsTouched();
  }


  creer(): void {
    this.isLoadingNatureClient = true;

    if (this.form.invalid) {
      this.markAllFieldsAsTouched();
      this.erreurCreationToast.show();
      this.isLoadingNatureClient = false;
      return;
    }

    const nouvelleNatureClient: Natureclient = this.form.value;

    this.isLoadingNatureClient = true;

    this.natureClientService.creer(nouvelleNatureClient).subscribe({
      next: (nouvelleNatureClient) => {
        // Réinitialise le modèle
        this.nouvelleNatureClient = {
          id: 0,
          nom: ''
        };

        // Ajoute à la liste affichée
        this.natureClients.push(nouvelleNatureClient);
        this.isLoadingNatureClient = false;
        this.form.reset();
        this.showSuccessToast();

        // Attendre 2 secondes avant de rediriger
        setTimeout(() => {
          this.router.navigate(['kyc/admin/liste-groupes']);
        }, 2000);            },
      error: err => {
        console.error('Erreur lors de la création de la nature client :', err);
        this.isLoadingNatureClient = false;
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

}

  // getProfils(): void {
  //   this.isLoadingProfil = true;
  //   this.profilService.lister().subscribe({
  //     next: data => {
  //       this.profils = data;
  //       this.isLoadingProfil = false;
  //     },
  //     error: err => {
  //       console.error('Erreur lors de la récupération des profils :', err);
  //       this.isLoadingProfil = false;
  //     }
  //   });
  // }

  // private getServices() {
  //   this.isLoadingService = true;
  //   this.serviceService.getAll().subscribe({
  //     next: (data) => {
  //       this.services = data;
  //       console.log(this.services);
  //       this.isLoadingService = false;
  //     },
  //     error: (err) => {
  //       console.error('Erreur lors du chargement des services :', err);
  //       this.isLoadingService = false;
  //     }
  //   });
  // }
