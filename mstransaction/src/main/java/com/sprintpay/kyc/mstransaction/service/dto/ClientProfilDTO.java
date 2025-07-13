package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
public class ClientProfilDTO {
    private long id;
    private String nom;
    private String description;
    private long niveau;
}

