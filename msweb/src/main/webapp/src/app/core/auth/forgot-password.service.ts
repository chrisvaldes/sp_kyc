import {Observable} from 'rxjs';
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ApplicationConfigService} from '@config/application-config.service';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ForgotPasswordService {
  private apiUrl = '';

  constructor(
    private http: HttpClient,
    private applicationConfigService: ApplicationConfigService,
    private router: Router
  ) {
    this.apiUrl = this.applicationConfigService.getEndpointFor('api/mot-de-passe/', 'spkycmsuaa');
  }

  // Envoie l'email avec l'OTP via un paramètre GET simulé par POST
  demanderReinitialisation(email: string): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}demander`,
      null,
      { params: { email } }
    );
  }


  reinitialiserMotDePasse(resetPassword: {
    otp: string;
    motDePasse: string;
    confirmerMotDePasse: string;
  }): Observable<string> {
    return this.http.post<string>(
      `${this.apiUrl}reinitialiser`,
      resetPassword,
      { observe: 'body' } // idem ici
    );
  }

}
