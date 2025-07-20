package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.repository.GroupeRepository;
import com.sprintpay.kyc.msconfig.service.GroupeService;
import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;
import com.sprintpay.kyc.msconfig.service.mapper.GroupeMapper;
import com.sprintpay.kyc.msconfig.web.error.GroupeException;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GroupeServiceImpl implements GroupeService {

    private final GroupeRepository groupeRepository;
    private final GroupeMapper groupeMapper;

    public GroupeServiceImpl(GroupeRepository groupeRepository, GroupeMapper groupeMapper) {
        this.groupeRepository = groupeRepository;
        this.groupeMapper = groupeMapper;
    }

    @Override
    public GroupeDTO creerGroupe(GroupeDTO groupeDTO) {
        if (groupeRepository.existsGroupeByNom(groupeDTO.getNom())) {
            throw new RuntimeException("Un groupe avec ce nom existe déjà");
        }

        Groupe groupe = groupeMapper.mapToEntity(groupeDTO);
        Groupe saved = groupeRepository.save(groupe);
        return groupeMapper.apply(saved);
    }

    @Override
    public void supprimerGroupe(long id) {
        if (!groupeRepository.existsById(id)) {
            throw new GroupeException(id);
        }
        groupeRepository.deleteById(id);
    }

    @Override
    public List<GroupeDTO> listerGroupes() {
        return groupeRepository.findAll()
                .stream()
                .map(groupeMapper::apply)
                .toList();
    }

    @Override
    public GroupeDTO modifierGroupe(Long id, GroupeDTO groupeDTO) {
        return groupeRepository.findById(id)
                .map(existingGroupe -> {
                    existingGroupe.setNom(groupeDTO.getNom());
                    Groupe updated = groupeRepository.save(existingGroupe);
                    return groupeMapper.apply(updated);
                })
                .orElseThrow(() -> new RuntimeException("Groupe non trouvé avec l'id : " + id));
    }

    @Override
    public GroupeDTO afficherGroupe(long id) {
        Groupe groupe = groupeRepository.findById(id)
                .orElseThrow(() -> new GroupeException(id));
        return groupeMapper.apply(groupe);
    }
}


