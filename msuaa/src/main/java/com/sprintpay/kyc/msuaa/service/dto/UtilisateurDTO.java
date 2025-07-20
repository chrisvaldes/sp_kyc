package com.sprintpay.kyc.msuaa.service.dto;

import com.sprintpay.kyc.msuaa.model.Application;
import com.sprintpay.kyc.msuaa.model.enumeration.Role;
import lombok.*;

import java.util.Date;

@Getter
@Setter
@ToString
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UtilisateurDTO {

    private Long id;

    private String nom;

    private String prenom;

    private Date dateDeNaissance;

    private String email;

    private String telephone;

    private String motDePasse;

    private String adresse;

    private Role role;


    private Application application;

    private String isActive;
}
