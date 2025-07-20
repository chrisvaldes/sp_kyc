package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.model.ProfilConfig;
import com.sprintpay.kyc.msconfig.repository.NatureClientRepository;
import com.sprintpay.kyc.msconfig.repository.ProfilConfigRepository;
import com.sprintpay.kyc.msconfig.repository.ProfilRepository;
import com.sprintpay.kyc.msconfig.service.NatureClientService;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.mapper.NatureClientMapper;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilConfigMapper;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilMapper;
import com.sprintpay.kyc.msconfig.web.error.NatureClientException;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class NatueClientServiceImpl  implements NatureClientService {

    private final NatureClientRepository natureClientRepository;
    private final NatureClientMapper natureClientMapper;
    private final ProfilRepository profilRepository;
    private final ProfilMapper profilMapper;


    @Override
    public NatureClientDTO creerNatureClient(NatureClientDTO natureClientDTO) {

        try {

            // Vérifie que le profil existe
//            Profil profil = profilRepository.findById(natureClientDTO.getProfil().getId())
//                    .orElseThrow(() -> new EntityNotFoundException("Profil non trouvé"));

            // Vérifie que le nom n'existe pas déjà
            if (natureClientRepository.existsNatureClientByNom(natureClientDTO.getNom())) {
                throw new RuntimeException("Une nature client avec ce nom existe déjà");
            }

            // Conversion DTO → Entity + liaison du profil
            NatureClient natureClient = natureClientMapper.mapToEntity(natureClientDTO);
//            natureClient.setProfil(profil);

            NatureClient saved = natureClientRepository.save(natureClient);
            return natureClientMapper.apply(saved); // conversion Entity → DTO

        }
        catch (EntityNotFoundException e) {
//            System.out.println("profil id : "+ natureClientDTO.getProfil().getId());
            System.out.println(e.getMessage());
            return null;
        }


    }



    @Override
    public void supprimerNatureClient(Long id) {
        if (!natureClientRepository.existsById(id)) {
            throw new NatureClientException(id);
        }

        natureClientRepository.deleteById(id);
    }

    @Override
    public List<NatureClientDTO> listerNatureClients() {
        return natureClientRepository.findAll()
                .stream()
                .map(natureClientMapper::apply)
                .toList();
    }

    @Override
    public NatureClientDTO modifierNatureClient(Long id, NatureClientDTO natureClientDTO) {
        NatureClient existingNatureClient = natureClientRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("NatureClient non trouvée avec l'id : " + id));

//        Profil profil = profilRepository.findById(natureClientDTO.getProfil().getId())
//                .orElseThrow(() -> new EntityNotFoundException("Profil non trouvé avec l'id : " + natureClientDTO.getProfil().getId()));


        existingNatureClient.setNom(natureClientDTO.getNom());
//        existingNatureClient.setServiceId(natureClientDTO.getServiceId());
//        existingNatureClient.setProfil(profil);

        NatureClient updated = natureClientRepository.save(existingNatureClient);
        return natureClientMapper.apply(updated);
    }


    @Override
    public NatureClientDTO afficherNatureClient(Long id) {
        Optional<NatureClient> natureClient = natureClientRepository.findById(id);
        if (!natureClient.isPresent()) {
            throw new NatureClientException(id);}
            return natureClientMapper.apply(natureClient.get());

    }
}
