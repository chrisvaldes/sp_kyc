package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.ValeurChamp;
import com.sprintpay.kyc.msuaa.repository.ValeurChampRepository;
import com.sprintpay.kyc.msuaa.service.ValeurChampService;
import com.sprintpay.kyc.msuaa.service.dto.ValeurChampDTO;
import com.sprintpay.kyc.msuaa.service.mapper.ValeurChampMapper;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional; // Assurez-vous que c'est jakarta.transaction.Transactional si vous êtes en Spring Boot 3+
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ValeurChampServiceImpl implements ValeurChampService {

    private final ValeurChampRepository repository;
    private final ValeurChampMapper mapper; // C'est ici votre instance injectée du mapper

    @Override
    public List<ValeurChampDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper) // Correct : utilise l'instance 'mapper'
                .toList();
    }

    @Override
    public ValeurChampDTO findById(Integer id) {
        return repository.findById(id)
                .map(mapper) // Correct : utilise l'instance 'mapper'
                .orElseThrow(() -> new EntityNotFoundException("ValeurChamp non trouvé"));
    }

    @Override
    public ValeurChampDTO create(ValeurChampDTO dto) {
        ValeurChamp entity = mapper.mapToEntity(dto);
        return mapper.apply(repository.save(entity));
    }

    @Override
    public ValeurChampDTO update(Integer id, ValeurChampDTO dto) {
        ValeurChamp existing = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ValeurChamp non trouvé"));

        // Assurez-vous que le Champ est correctement mis à jour.
        // Si 'mapToEntity' dans le mapper gère la récupération du Champ depuis la base, c'est bon.
        // Sinon, vous devrez peut-être obtenir le Champ existant du 'existing' et le mettre à jour.
        // Par exemple: existing.getChamp().setXXX(dto.getChamp().getXXX());
        // Mais pour l'instant, nous suivons votre implémentation actuelle.
        existing.setName(dto.getName());
        existing.setValeur(dto.getValeur());
        existing.setChamp(mapper.mapToEntity(dto).getChamp()); // Cela recrée potentiellement le champ ou le récupère

        return mapper.apply(repository.save(existing));
    }

    @Override
    public void delete(Integer id) {
        repository.deleteById(id);
    }

    @Override
    @Transactional // J'ai remis l'annotation ici, car c'est une bonne pratique.
    public List<ValeurChampDTO> getValeurChampsByClientId(long idClient) {

        // 1. Appelle le repository pour récupérer les entités ValeurChamp par idClient
        List<ValeurChamp> valeurChamps = repository.findByIdClient(idClient);

        List<ValeurChampDTO> dtoList = valeurChamps.stream()
                .map(mapper::apply) // <-- CORRECTION APPLIQUÉE ICI : Utilise l'instance 'mapper'
                .collect(Collectors.toList());

        return dtoList;
    }
}