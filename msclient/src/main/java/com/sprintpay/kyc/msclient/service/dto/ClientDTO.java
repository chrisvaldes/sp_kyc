package com.sprintpay.kyc.msclient.service.dto;

import com.sprintpay.kyc.msclient.model.Enumeration.Statut;
import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.pojo.NatureClient;
import com.sprintpay.kyc.msclient.pojo.Profil;

import jakarta.persistence.Column;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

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
    private LocalDate dateNaissance;
    private Boolean isblaclist;
    private Long solde;
    private Profil profil;
    private Long numeroCni;
    private Boolean isFromWeb = false; // true = en ligne, false = agence
    private Boolean vueParAdmin = false;
    private Statut statut;
    @Column(updatable = false)
    private LocalDateTime dateCreation;

    private NatureClient natureClient;

}
