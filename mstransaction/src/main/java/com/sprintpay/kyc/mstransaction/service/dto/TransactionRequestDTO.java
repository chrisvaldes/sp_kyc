package com.sprintpay.kyc.mstransaction.service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TransactionRequestDTO {
    private TransactionDTO transaction;
    private ClientDTO client;
}
