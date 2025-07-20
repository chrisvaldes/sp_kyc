package com.sprintpay.kyc.msconfig.service.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProfilDTO {

    private long id;
    private String nom;
    private String description;
    private long niveau;
    //private long serviceId;
}
