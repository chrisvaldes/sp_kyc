package com.sprintpay.kyc.mstransaction.service.mapper;

import java.util.function.Function;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import com.sprintpay.kyc.mstransaction.model.Alerte;
import com.sprintpay.kyc.mstransaction.service.dto.AlerteDTO;

@Component
public class AlerteMapper implements Function<Alerte, AlerteDTO> {

    @Override
    public AlerteDTO apply(Alerte alerte) {

        AlerteDTO alerteDTO = new AlerteDTO();

        // copie les propriétés de l'entité Transaction vers TransactionDTO
        BeanUtils.copyProperties(alerte, alerteDTO);
        
        return alerteDTO;
 
    }

    public Alerte mapToAlerte(AlerteDTO alerteDTO){

        Alerte alerte = new Alerte();

        BeanUtils.copyProperties(alerteDTO, alerte);

        return alerte;
    }
}
    