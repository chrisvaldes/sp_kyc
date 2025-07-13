package com.sprintpay.kyc.mstransaction.service.dto;  

import com.sprintpay.kyc.mstransaction.model.Enumeration.Statut;
 
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ClientDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String telephone;
    private String ville;
    private String lieuNaissance;
    private String dateNaissance;
    private String countryIsoCode;
    private Boolean isblaclist;
    private Long solde;
    private Statut statut;
    private Long numeroCni;
    private ClientProfilDTO profil;

    private NatureClientDTO natureClient;

}
