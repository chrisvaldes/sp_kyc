package com.sprintpay.kyc.msclient.service.impl;


import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.repository.NatureClientProfilRepository;
import com.sprintpay.kyc.msclient.service.NatureClientProfilService;
import com.sprintpay.kyc.msclient.service.dto.NatureClientProfilDTO;
import com.sprintpay.kyc.msclient.service.mapper.NatureClientProfilMapper;
import com.sprintpay.kyc.msclient.web.error.NatureClientProfilException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NatureClientProfilImpl implements NatureClientProfilService {


    private final NatureClientProfilRepository natureClientProfilRepository;
    private final NatureClientProfilMapper natureClientProfilMapper;


    @Override
    public NatureClientProfilDTO creerNatureClientProfil(NatureClientProfilDTO natureClientProfilDTO) {
        NatureClientProfil natureClientProfil = new NatureClientProfil();
        natureClientProfil.setIdnatureClient(natureClientProfilDTO.getIdnatureClient());
        natureClientProfil.setIdProfil(natureClientProfilDTO.getIdProfil());
        natureClientProfil.setIdClient(natureClientProfilDTO.getIdClient());
        NatureClientProfil saved = natureClientProfilRepository.save(natureClientProfil);
        return natureClientProfilMapper.apply(saved);
    }

    @Override
    public void supprimerNatureClientProfil(long id) {
        if (!natureClientProfilRepository.existsById(id)) {
            throw new RuntimeException("Le profil à supprimer n'existe pas.");
        }
        natureClientProfilRepository.deleteById(id);

    }

    @Override
    public List<NatureClientProfilDTO> listerNatureClientProfil() {
        List<NatureClientProfil> natureClientProfils = natureClientProfilRepository.findAll();
        List<NatureClientProfilDTO> dtoList = natureClientProfils.stream()
                .map(natureClientProfilMapper::apply)
                .collect(Collectors.toList());
        return dtoList;
    }

    @Override
    public NatureClientProfilDTO afficherNatureClientProfil(Long id) {
        Optional<NatureClientProfil> natureClientProfil = natureClientProfilRepository.findById(id);
        if (!natureClientProfil.isPresent()) {
            throw new NatureClientProfilException( natureClientProfil.get().getIdnatureClient() );}
            return natureClientProfilMapper.apply(natureClientProfil.get());
        }

}

