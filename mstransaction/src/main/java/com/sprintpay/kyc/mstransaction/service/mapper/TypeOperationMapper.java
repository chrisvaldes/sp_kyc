package com.sprintpay.kyc.mstransaction.service.mapper;

import java.util.function.Function;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import com.sprintpay.kyc.mstransaction.model.TypeOperation;
import com.sprintpay.kyc.mstransaction.service.dto.TypeOperationDTO;

@Component
public class TypeOperationMapper implements Function<TypeOperation, TypeOperationDTO> {

    @Override
    public TypeOperationDTO apply(TypeOperation typeOperation) {

        TypeOperationDTO typeOperationDTO = new TypeOperationDTO();

        // copie les propriétés de l'entité Transaction vers TransactionDTO
        BeanUtils.copyProperties(typeOperation, typeOperationDTO);
        
        return typeOperationDTO;
 
    }

    public TypeOperation mapToTypeOperation(TypeOperationDTO typeOperationDTO){

        TypeOperation typeOperation = new TypeOperation();

        BeanUtils.copyProperties(typeOperationDTO, typeOperation);

        return typeOperation;
    } 
    
}
