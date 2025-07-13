package com.sprintpay.kyc.mstransaction.service.dto;
 

import java.time.LocalDateTime;

import org.springframework.http.ResponseEntity;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter

public class TransactionDTO {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String reference;

    private Double montantTransaction;
 
    private LocalDateTime dateTransaction;

    private Long expediteur;

    private TypeOperationDTO typeTransaction;

    private Double soldeExpAvant;

    private Double soldeExpApres;

    private Double destinateur;

    private Double soldeDestAvant;

    private Double soldeDestApres;

    private String nomDestinateur;

    private String prenomDestinateur; 

    private String paysExpediteur;

    private String paysDestinateur;

    private Long backOfficeId;

    private String agenceTransaction;

    private String devise;

    private Boolean score;

    private Boolean fraude;

    private Boolean isLocked;

    private ClientDTO Client; 

}
