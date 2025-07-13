package com.sprintpay.kyc.mstransaction.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TransactionCumul {
    private Transaction transaction;
    private Long montantCumul;
}
