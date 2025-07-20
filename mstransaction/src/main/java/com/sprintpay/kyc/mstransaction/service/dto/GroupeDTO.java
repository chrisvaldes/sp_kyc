package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
@NoArgsConstructor

public class GroupeDTO {

    private long id;
    private String nom;
    private long applicationId;

}
