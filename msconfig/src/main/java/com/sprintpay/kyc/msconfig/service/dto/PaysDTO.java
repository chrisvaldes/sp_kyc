package com.sprintpay.kyc.msconfig.service.dto;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaysDTO {

    private long id;
    private String nom;

    private Devise devise;
    private Groupe groupe;

}
