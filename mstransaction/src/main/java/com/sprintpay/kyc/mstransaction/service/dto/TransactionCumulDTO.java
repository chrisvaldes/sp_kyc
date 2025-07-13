package com.sprintpay.kyc.mstransaction.service.dto;

import org.springframework.data.annotation.Transient;

import com.sprintpay.kyc.mstransaction.model.Transaction;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TransactionCumulDTO {

    private Transaction transaction;
    private Double montantCumul;
 
    private TransactionDTO transactionDto;
 
    public TransactionCumulDTO(Transaction transaction, Double montantCumul) {
        this.transaction = transaction;
        this.montantCumul = montantCumul;
    }
}
 

