package com.sprintpay.kyc.msconfig.service.dto;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PieceDTO {

    private long id;
    private String nom;
    private Date dateExpiration;

    private NatureClient natureClient;


}
