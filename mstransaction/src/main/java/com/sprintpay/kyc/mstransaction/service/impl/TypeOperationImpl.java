package com.sprintpay.kyc.mstransaction.service.impl;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ThreadLocalRandom;

import org.springframework.stereotype.Service;

import com.sprintpay.kyc.mstransaction.model.Transaction;
import com.sprintpay.kyc.mstransaction.model.TypeOperation;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Duree;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Statut;
import com.sprintpay.kyc.mstransaction.repository.TypeOperationRepository;
import com.sprintpay.kyc.mstransaction.service.TypeOperationService;
import com.sprintpay.kyc.mstransaction.service.dto.ClientDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ServiceDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionRequestDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TypeOperationDTO;
import com.sprintpay.kyc.mstransaction.service.mapper.TypeOperationMapper;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceProfil;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceUaaService;
import com.sprintpay.kyc.mstransaction.web.error.TransactionException;

import jakarta.persistence.EntityNotFoundException;

@Service
public class TypeOperationImpl implements TypeOperationService {

    TypeOperationMapper typeOperationMapper;
    TypeOperationRepository typeOperationRepository;
    FeignServiceUaaService feignServiceUaaService;

    public TypeOperationImpl(TypeOperationMapper typeOperationMapper, TypeOperationRepository typeOperationRepository,
            FeignServiceUaaService feignServiceUaaService) { 
        this.typeOperationMapper = typeOperationMapper;
        this.typeOperationRepository = typeOperationRepository;
        this.feignServiceUaaService = feignServiceUaaService;
    }

    @Override
    public TypeOperationDTO creer(TypeOperationDTO typeOperationDTO) {
        TypeOperation typeOperation = typeOperationMapper.mapToTypeOperation(typeOperationDTO);

        typeOperation.setId(null);
        typeOperation.setService(typeOperationDTO.getService().getId());
        typeOperation.setCode(this.generateCode());
        try {
            TypeOperation typeOperationSaved = typeOperationRepository.save(typeOperation);
            return typeOperationMapper.apply(typeOperationSaved);

        } catch (Exception e) {
            // Logger peut être ajouté ici
            throw new RuntimeException("Erreur lors de la création du TypeOperation", e);
        }
    }

    @Override
    public List<TypeOperationDTO> liste() {

        List<TypeOperation> typeOperations = typeOperationRepository.findAll();
        List<TypeOperationDTO> typeOperationDTOs = new ArrayList<>();

        for (TypeOperation typeOperation : typeOperations) {

            TypeOperationDTO dto = typeOperationMapper.apply(typeOperation);
           
            Long serviceId = typeOperation.getService();
            if (serviceId != null) {
                try {

                    ServiceDTO serviceDTO = feignServiceUaaService.recupererServiceParId(serviceId);

                    if (serviceDTO != null) {
                        dto.setService(serviceDTO);
                    } else {
                        dto.setService(null);
                        System.out.println("service non trouvé ou erreur HTTP pour ID : " + serviceId);
                    }

                } catch (Exception e) {
                    dto.setService(null);
                    System.out.println("Erreur lors de la récupération du service avec l’ID : " + serviceId + " — "
                            + e.getMessage());
                }
            } else {
                dto.setService(null);
                System.out.println("Aucun ID service pour ce type d'operation.");
            }

            typeOperationDTOs.add(dto);
        }

        return typeOperationDTOs;

    }

    @Override
    public TypeOperationDTO detail(Long id) { 

        TypeOperation typeOperation = typeOperationRepository.findById(id)
                .orElseThrow(TransactionException::new);
        return typeOperationMapper.apply(typeOperation);
    }

    @Override
    public TypeOperationDTO supprimer(Long id) {
        Optional<TypeOperation> optionalTypeOperation = typeOperationRepository.findById(id);

        if (optionalTypeOperation.isPresent()) {
            TypeOperation typeOperation = optionalTypeOperation.get();
            typeOperationRepository.deleteById(id);
            return typeOperationMapper.apply(typeOperation);
        } else {
            throw new EntityNotFoundException("TypeOperation avec id " + id + " non trouvé.");
        }
    }

    @Override
    public TypeOperationDTO update(Long id, TypeOperationDTO dto) {
        // Vérifie d'abord si l'élément existe
        TypeOperation existing = typeOperationRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("TypeOperation avec id " + id + " non trouvé."));

        // Met à jour les champs nécessaires
        existing.setNom(dto.getNom());
        existing.setLimitableByConformity(dto.isLimitableByConformity());

        if (dto.getService() != null && dto.getService().getId() != null) {
            existing.setService(dto.getService().getId());
        }

        try {
            TypeOperation updated = typeOperationRepository.save(existing);
            return typeOperationMapper.apply(updated);
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de la mise à jour du TypeOperation", e);
        }
    }

   

    private Long generateCode() {
        return (long) ThreadLocalRandom.current().nextInt(1_000, 10_000);
    }

}
 