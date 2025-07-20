package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.repository.DeviseRepository;
import com.sprintpay.kyc.msconfig.service.DeviseService;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;
import com.sprintpay.kyc.msconfig.service.mapper.DeviseMapper;
import com.sprintpay.kyc.msconfig.web.error.DeviseException;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.zip.DataFormatException;

@Service
public class DeviseServiceImpl implements DeviseService {

    private final DeviseRepository deviseRepository;
    private final DeviseMapper deviseMapper;

    public DeviseServiceImpl(DeviseRepository deviseRepository, DeviseMapper deviseMapper) {
        this.deviseRepository = deviseRepository;
        this.deviseMapper = deviseMapper;
    }


    @Override
    public DeviseDTO creerDevise(DeviseDTO deviseDTO) {
        if (deviseRepository.existsDeviseByCode(deviseDTO.getCode())) {
            throw new RuntimeException("Une devise avec ce nom existe déjà");
        }

        Devise devise = deviseMapper.mapToEntity(deviseDTO);
        Devise deviseSaved = deviseRepository.save(devise);
        return deviseMapper.apply(deviseSaved);
    }

    @Override
    public void supprimerDevise(long id) {
        Devise devise = deviseRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Devise non trouvée avec l'id : " + id));
        deviseRepository.delete(devise);
    }

    @Override
    public List<DeviseDTO> listerDevises() {
        return deviseRepository.findAll()
                .stream()
                .map(deviseMapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public DeviseDTO modifierDevise(Long id, DeviseDTO deviseDTO) {
        return deviseRepository.findById(id)
                .map(existingDevise -> {
                    existingDevise.setCode(deviseDTO.getCode());
                    existingDevise.setNom(deviseDTO.getNom());
                    existingDevise.setApplicationId(deviseDTO.getApplicationId());
                    Devise updated = deviseRepository.save(existingDevise);
                    return deviseMapper.apply(updated);
                })
                .orElseThrow(() -> new RuntimeException("Devise non trouvée avec l'id : " + id));
    }

    @Override
    public DeviseDTO afficherDevise(Long id) {
        Devise devise = deviseRepository.findById(id)
                .orElseThrow(DeviseException::new); // Utilise le constructeur sans argument
        return deviseMapper.apply(devise);
    }




}

