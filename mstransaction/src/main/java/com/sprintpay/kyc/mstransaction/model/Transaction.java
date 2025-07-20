package com.sprintpay.kyc.mstransaction.model;

import java.sql.Date;
import java.time.LocalDateTime;

import org.springframework.format.annotation.DateTimeFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String reference;

    private Double montantTransaction;
 
    private LocalDateTime dateTransaction;

    private Long expediteur;

    private Long typeTransaction;

    private Double soldeExpAvant;

    private Double soldeExpApres;

    private Double destinateur;

    private Double soldeDestAvant;

    private Double soldeDestApres;

    private String nomDestinateur;

    private String prenomDestinateur; 

    private String paysExpediteur;

    private String paysDestinateur;

    private Double backOfficeId;

    private String agenceTransaction;

    private String devise;

    private Boolean score;

    private Boolean fraude;

    private Boolean isLocked;
 
}
