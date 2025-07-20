// src/app/services/form-data.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { Step1Data, Step2Data, Step3Data, Step4Data } from '@models/clientWebSide/formDataSteps';

@Injectable({ providedIn: 'root' })
export class FormDataService {
  private step1Data: Step1Data | null = null;
  private step2Data: Step2Data | null = null;
  private step3Data: Step3Data | null = null;
  private step4Data: Step4Data | null = null;

     private apiUrl: string = ""; 
     private checkEmailUrl : string = "";
  
     constructor(
        private httpClient: HttpClient,
        private applicationConfigService: ApplicationConfigService
     ) {
        this.apiUrl = applicationConfigService.getEndpointFor("api/transaction", "spkycmstransaction");
        this.checkEmailUrl = applicationConfigService.getEndpointFor("api/email", "spkycmsclient");
     }

  setStep1(data: Step1Data) { this.step1Data = data; }
  getStep1(): Step1Data | null { return this.step1Data; }

  setStep2(data: Step2Data) { this.step2Data = data; }
  getStep2(): Step2Data | null { return this.step2Data; }

  setStep3(data: Step3Data) { this.step3Data = data; }
  getStep3(): Step3Data | null { return this.step3Data; }

  setStep4(data: Step4Data) { this.step4Data = data; }
  getStep4(): Step4Data | null { return this.step4Data; }

  getAllData() {
    return {
      step1: this.step1Data,
      step2: this.step2Data,
      step3: this.step3Data,
      step4: this.step4Data,
    };
  }

  envoyerPourVerification(donnees: any, photo: File, recto: File, verso: File) {
    const formData = new FormData();

    // Les données texte sont converties en JSON string
    formData.append('donnees', JSON.stringify(donnees));

    // Les fichiers sont attachés
    formData.append('photo_client', photo);
    formData.append('photo_id', recto);
    formData.append('verso_id', verso);

    console.log("pret à envoyer ", formData);
    

    return this.httpClient.post('http://localhost:8080/verification-globale/', formData);
  }

 checkEmail(email: string) {
    const body = { destinataire: email };
    console.log('adresse mail à envoyer : ', body);
    return this.httpClient.post(`${this.checkEmailUrl}/verification`, body, {
  headers: { 'Content-Type': 'application/json' }
});
  }

}



// src/app/services/form-data.service.ts
// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { ApplicationConfigService } from '@config/application-config.service';
// import { Step1Data, Step2Data, Step3Data, Step4Data } from '@models/clientWebSide/formDataSteps';

// @Injectable({ providedIn: 'root' })
// export class FormDataService {
//   private step1Data: Step1Data | null = null;
//   private step2Data: Step2Data | null = null;
//   private step3Data: Step3Data | null = null;
//   private step4Data: Step4Data | null = null;

//      private apiUrl: string = ""; 
  
//      constructor(
//         private httpClient: HttpClient,
//         private applicationConfigService: ApplicationConfigService
//      ) {
//         this.apiUrl = applicationConfigService.getEndpointFor("api/verification", "spkycmsclient");
//      }

//   setStep1(data: Step1Data) { this.step1Data = data; }
//   getStep1(): Step1Data | null { return this.step1Data; }

//   setStep2(data: Step2Data) { this.step2Data = data; }
//   getStep2(): Step2Data | null { return this.step2Data; }

//   setStep3(data: Step3Data) { this.step3Data = data; }
//   getStep3(): Step3Data | null { return this.step3Data; }

//   setStep4(data: Step4Data) { this.step4Data = data; }
//   getStep4(): Step4Data | null { return this.step4Data; }

//   getAllData() {
//     return {
//       step1: this.step1Data,
//       step2: this.step2Data,
//       step3: this.step3Data,
//       step4: this.step4Data,
//     };
//   }

//   envoyerPourVerification(donnees: any, photo: File, recto: File, verso: File) {
//     const formData = new FormData();

//     // Les données texte sont converties en JSON string
//     formData.append('donnees', JSON.stringify(donnees));

//     // Les fichiers sont attachés
//     formData.append('photo_client', photo);
//     formData.append('photo_id', recto);
//     formData.append('verso_id', verso);

//     console.log("pret à envoyer ", formData); 
//     return this.httpClient.post(this.apiUrl, formData);
//   }

// }