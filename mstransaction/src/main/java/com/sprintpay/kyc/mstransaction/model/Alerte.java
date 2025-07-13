package com.sprintpay.kyc.mstransaction.model;

import java.time.LocalDateTime;
import java.util.Date;

import org.springframework.format.annotation.DateTimeFormat;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter; 

 
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Alerte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    private String reference;
     
    private String raison;
    
    private LocalDateTime date;
  
    private Boolean existenceStatus = Boolean.FALSE;

    private boolean lue;

}
