package com.sprintpay.kyc.msuaa.service.dto;

import lombok.*;

@Getter
@Setter
@ToString
@AllArgsConstructor
@NoArgsConstructor
public class ApplicationDTO {

    private long id;

    private String nom;

    private String clePrivee;

    private String publicKey;

}
