package com.sprintpay.kyc.msclient.model;

import com.sprintpay.kyc.msclient.model.Enumeration.Statut;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String prenom;

    @Column(unique = true)
    private String email;

    @Column(unique = true)
    private String telephone;

    private String ville;

    @Column(unique = true)
    private Long numeroCni;

    private String lieuNaissance;

    private LocalDate dateNaissance;

    private Long solde;

    private String motif = null;

    private Boolean isblaclist = false;

    private Boolean isFromWeb = false; // true = en ligne, false = agence
    private Boolean vueParAdmin = false;
    @Enumerated(EnumType.STRING)
    private Statut statut;
    @Column(updatable = false)
    private LocalDateTime dateCreation;

}
