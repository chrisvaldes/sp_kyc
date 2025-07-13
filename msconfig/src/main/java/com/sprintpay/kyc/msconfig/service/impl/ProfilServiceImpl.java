package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.repository.ProfilRepository;
import com.sprintpay.kyc.msconfig.service.ProfilService;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilMapper;
import com.sprintpay.kyc.msconfig.web.error.ProfilException;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProfilServiceImpl  implements ProfilService {

    private final ProfilRepository profilRepository;
    private final ProfilMapper profilMapper;

    @Override
    public ProfilDTO creerProfil(ProfilDTO profilDTO) {
        try {
            if (profilRepository.existsProfilConfigByNom(profilDTO.getNom())) {
                throw new RuntimeException("Un profil avec ce nom existe déjà");
            }
            Profil profil = profilMapper.mapToEntity(profilDTO);
            Profil saved = profilRepository.save(profil);
            ProfilDTO savedDTO = profilMapper.apply(saved);
            return savedDTO;
        }
        catch (EntityNotFoundException e) {
            System.out.println("profil id : "+ profilDTO );
            System.out.println(e.getMessage());
            return null;
        }

    }

    @Override
    public void supprimerProfil(Long id) {
        if (!profilRepository.existsById(id)) {
            throw new ProfilException(id);
        }
        profilRepository.deleteById(id);
    }

    @Override
    public List<ProfilDTO> listerProfil() {
        return profilRepository.findAll()
                .stream()
                .map(profilMapper::apply)
                .toList();
    }

    @Override
    public ProfilDTO modifierProfil(Long id, ProfilDTO profilDTO) {
        return profilRepository.findById(id)
                .map(existingProfil -> {
                    existingProfil.setNom(profilDTO.getNom());
                    Profil updatedProfil = profilRepository.save(existingProfil);
                    return profilMapper.apply(updatedProfil);
                })
                .orElseThrow(() -> new RuntimeException("Profil non trouvé avec l'id : " + id));
    }

    @Override
    public ProfilDTO afficherProfil(Long id) {
        Optional<Profil> profil = profilRepository.findById(id);
        if (profil.isEmpty()) {
            throw new ProfilException(id); // Exception uniquement si le profil n'existe pas
        }
        return profilMapper.apply(profil.get());
    }
}
