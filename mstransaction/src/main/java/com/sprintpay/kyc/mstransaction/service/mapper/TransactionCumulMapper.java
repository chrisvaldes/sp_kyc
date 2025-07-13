package com.sprintpay.kyc.mstransaction.service.mapper;

import java.util.function.Function;

import org.springframework.beans.BeanUtils; 
import org.springframework.stereotype.Component;

import com.sprintpay.kyc.mstransaction.model.Transaction; 
import com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO;

@Component
public class TransactionCumulMapper implements Function<Transaction, TransactionCumulDTO> {

    @Override
    public TransactionCumulDTO apply(Transaction transaction) {

        TransactionCumulDTO transactionDTO = new TransactionCumulDTO();

        // copie les propriétés de l'entité Transaction vers TransactionDTO
        BeanUtils.copyProperties(transaction, transactionDTO);
        
        return transactionDTO;
 
    }

    public Transaction mapToTransaction(TransactionCumulDTO transactionDTO){

        Transaction transaction = new Transaction();

        BeanUtils.copyProperties(transactionDTO, transaction);

        return transaction;
    }
}
    