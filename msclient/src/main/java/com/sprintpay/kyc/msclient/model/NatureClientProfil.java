package com.sprintpay.kyc.msclient.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class NatureClientProfil {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long idnatureClient;
    private Long idProfil;
    private Long idClient;


}
