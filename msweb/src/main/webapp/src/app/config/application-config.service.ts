import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApplicationConfigService {

  private endpointPrefix = environment.gateway;
  private microfrontend = false;

  setEndpointPrefix(endpointPrefix: string): void {
    this.endpointPrefix = endpointPrefix;
  }

  setMicrofrontend(microfrontend = true): void {
    this.microfrontend = microfrontend;
  }

  isMicrofrontend(): boolean {
    return this.microfrontend;
  }

  getEndpointFor(api: string, microservice?: string): string {
    if (microservice && api) {
      return `${this.endpointPrefix}${microservice}/${api}`;
    }
    if(!api && microservice){
      return `${this.endpointPrefix}${microservice}`;
    }
    return `${this.endpointPrefix}${api}`;
  }
}
