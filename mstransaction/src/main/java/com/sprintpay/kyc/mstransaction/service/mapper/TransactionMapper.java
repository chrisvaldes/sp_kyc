package com.sprintpay.kyc.mstransaction.service.mapper;

import java.util.function.Function;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import com.sprintpay.kyc.mstransaction.model.Transaction;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;

@Component
public class TransactionMapper implements Function<Transaction, TransactionDTO> {

    @Override
    public TransactionDTO apply(Transaction transaction) {

        TransactionDTO transactionDTO = new TransactionDTO();

        // copie les propriétés de l'entité Transaction vers TransactionDTO
        BeanUtils.copyProperties(transaction, transactionDTO);
        
        return transactionDTO;
 
    }

    public Transaction mapToTransaction(TransactionDTO transactionDTO){

        Transaction transaction = new Transaction();

        BeanUtils.copyProperties(transactionDTO, transaction);

        return transaction;
    }

    
}
