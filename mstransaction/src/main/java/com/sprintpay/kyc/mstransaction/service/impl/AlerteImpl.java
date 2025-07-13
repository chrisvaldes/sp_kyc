package com.sprintpay.kyc.mstransaction.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.sprintpay.kyc.mstransaction.model.Alerte;
import com.sprintpay.kyc.mstransaction.repository.AlerteRepository;
import com.sprintpay.kyc.mstransaction.service.AlerteService;
import com.sprintpay.kyc.mstransaction.service.dto.AlerteDTO; 
import com.sprintpay.kyc.mstransaction.service.mapper.AlerteMapper; 

@Service
public class AlerteImpl implements AlerteService {

    AlerteMapper alerteMapper;
    AlerteRepository alerteRepository;

    public AlerteImpl(AlerteMapper alerteMapper, AlerteRepository alerteRepository) {
        this.alerteMapper = alerteMapper;
        this.alerteRepository = alerteRepository;
    }

    @Override
    public AlerteDTO creerAlerte(AlerteDTO alerteDTO) {

        Alerte alerte = alerteMapper.mapToAlerte(alerteDTO);

        alerte.setId(null);
        try {
            Alerte alerteSaved = alerteRepository.save(alerte);
            return alerteMapper.apply(alerteSaved);

        } catch (Exception e) {
            // Logger peut être ajouté ici
            throw new RuntimeException("Erreur lors de la création du TypeOperation", e);
        }
    }

    @Override
    public List<AlerteDTO> listeAlertes() {
       return alerteRepository.findAll().stream()
                .map(alerteMapper::apply)
                .collect(Collectors.toList());
    }

}
