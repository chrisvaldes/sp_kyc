package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Champ;
import com.sprintpay.kyc.msuaa.model.ValeurChamp;
import com.sprintpay.kyc.msuaa.model.enumeration.TypeChamp;
import com.sprintpay.kyc.msuaa.repository.ChampRepository;
import com.sprintpay.kyc.msuaa.repository.ServiceRepository;
import com.sprintpay.kyc.msuaa.repository.ValeurChampRepository;
import com.sprintpay.kyc.msuaa.service.ChampService;
import com.sprintpay.kyc.msuaa.service.dto.ChampDTO;
import com.sprintpay.kyc.msuaa.service.mapper.ChampMapper;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChampServiceImpl implements ChampService {
    private final ChampRepository repository;
    private final ChampMapper mapper;
    private final ServiceRepository serviceRepository;
    private final ValeurChampRepository valeurChampRepository;

    @Transactional
    @Override
    public ChampDTO creerChamp(ChampDTO champDTO) {
        com.sprintpay.kyc.msuaa.model.Service service = serviceRepository.findById(champDTO.getServiceId().getId())
                .orElseThrow(() -> new RuntimeException("Service non trouvé avec l'ID : " + champDTO.getServiceId().getId()));

        Champ champ = mapper.mapToEntity(champDTO);
        champ.setService(service);

        // Sauvegarde initiale (pour obtenir l'ID)
        Champ champSaved = repository.save(champ);

        // Gestion des valeurs selon le type
        TypeChamp typeChamp = champ.getType();
        if (TypeChamp.ENUMERATION.equals(typeChamp)) {
            champSaved.setValeursEnum(champDTO.getValeurs());
            champSaved = repository.save(champSaved);
        } else if (TypeChamp.BOOLEAN.equals(typeChamp)) {
            champSaved.setValeursBoolean(champDTO.getValeurs());
            champSaved = repository.save(champSaved);
        } else if (champDTO.getValeurs() != null) {
            for (String valeur : champDTO.getValeurs()) {
                ValeurChamp valeurChamp = new ValeurChamp();
                valeurChamp.setName(champ.getNom());
                valeurChamp.setValeur(valeur);
                valeurChamp.setChamp(champSaved);
                valeurChampRepository.save(valeurChamp);
            }
        }
        return mapper.apply(champSaved);
    }

    @Override
    public List<Champ> getChampsByServiceId(Long serviceId) {
        return repository.findByServiceId(serviceId);
    }

    @Override
    public ChampDTO recupererChampParId(Long id) {
        Champ c = repository.findById(id.intValue())
                .orElseThrow(() -> new EntityNotFoundException("Champ non trouvé : " + id));
        return mapper.apply(c);
    }

    @Override
    public List<ChampDTO> listerChamp() {
        return repository.findAll().stream()
                .map(mapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public void supprimer(Long id) {
        if (!repository.existsById(id.intValue())) {
            throw new EntityNotFoundException("Champ non trouvé : " + id);
        }
        repository.deleteById(id.intValue());
    }
}
