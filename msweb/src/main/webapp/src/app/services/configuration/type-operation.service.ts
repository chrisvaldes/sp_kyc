import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApplicationConfigService } from '@config/application-config.service';
import { ITypeOperation, TypeOperationDTO } from '@models/typeOperation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TypeOperationService {

     private apiUrl: string = "";

     constructor(private httpClient: HttpClient, private applicationConfigService: ApplicationConfigService) {
        this.apiUrl = applicationConfigService.getEndpointFor("api/typeoperation", "spkycmstransaction")
     }

     public listeTypeOperation() : Observable<ITypeOperation[]>{
      return this.httpClient.get<ITypeOperation[]>(this.apiUrl);
     }

     public creer(typeOperation : TypeOperationDTO) : Observable<TypeOperationDTO>{
      return this.httpClient.post<TypeOperationDTO>(this.apiUrl, typeOperation);
     }

     public recupTypeOperationParId(id : number): Observable<TypeOperationDTO>{
        return this.httpClient.get<TypeOperationDTO>(`${this.apiUrl}/${id}`);
     }

     public modifierTypeOperation( typeOperation : TypeOperationDTO): Observable<TypeOperationDTO>{

      return this.httpClient.put<TypeOperationDTO>(`${this.apiUrl}/${typeOperation.id}`, typeOperation);
     }

     public supprimer(id : number): Observable<TypeOperationDTO>{
      return this.httpClient.delete<TypeOperationDTO>(`${this.apiUrl}/${id}`)
     }

     getAll(): Observable<TypeOperationDTO[]> {
      return this.httpClient.get<TypeOperationDTO[]>(this.apiUrl);
     }

     getById(id: number): Observable<TypeOperationDTO> {
      return this.httpClient.get<TypeOperationDTO>(`${this.apiUrl}/${id}`);
     }

}
