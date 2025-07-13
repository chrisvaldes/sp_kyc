package com.sprintpay.kyc.msuaa.service.mapper;

import com.sprintpay.kyc.msuaa.model.ValeurChamp;
import com.sprintpay.kyc.msuaa.repository.ChampRepository;
import com.sprintpay.kyc.msuaa.service.dto.ValeurChampDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
@RequiredArgsConstructor
public class ValeurChampMapper implements Function<ValeurChamp, ValeurChampDTO> {

    private final ChampMapper champMapper;
    private final ChampRepository champRepository;

    @Override
    public  ValeurChampDTO apply(ValeurChamp valeurChamp) {
        if (valeurChamp == null) return null;

        ValeurChampDTO dto = new ValeurChampDTO();
        dto.setId(valeurChamp.getId());
        dto.setName(valeurChamp.getName());
        dto.setValeur(valeurChamp.getValeur());
        dto.setChamp(champMapper.apply(valeurChamp.getChamp()));
        dto.setIdClient(valeurChamp.getIdClient()); // ✅ Ajout ici

        return dto;
    }

    public ValeurChamp mapToEntity(ValeurChampDTO dto) {
        if (dto == null) return null;

        ValeurChamp entity = new ValeurChamp();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setValeur(dto.getValeur());
        entity.setIdClient(dto.getIdClient()); // ✅ Correction ici

        if (dto.getChamp() != null && dto.getChamp().getId() != null) {
            entity.setChamp(champRepository.findById(Math.toIntExact(dto.getChamp().getId()))
                    .orElseThrow(() -> new IllegalArgumentException("Champ not found with id: " + dto.getChamp().getId())));
        } else {
            throw new IllegalArgumentException("Champ ID must not be null when mapping ValeurChampDTO to entity");
        }

        return entity;
    }
}
