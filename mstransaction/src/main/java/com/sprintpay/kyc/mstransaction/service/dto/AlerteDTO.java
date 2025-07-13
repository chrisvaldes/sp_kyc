package com.sprintpay.kyc.mstransaction.service.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class AlerteDTO {

    private Long id;

    private String reference;

    private String raison;

    private LocalDateTime date;

    private boolean lue;


}
