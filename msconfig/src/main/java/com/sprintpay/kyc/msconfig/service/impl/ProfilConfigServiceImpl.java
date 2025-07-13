package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.model.ProfilConfig;
import com.sprintpay.kyc.msconfig.proxy.MstransactionProxy;
import com.sprintpay.kyc.msconfig.proxy.MsuaaProxy;
import com.sprintpay.kyc.msconfig.repository.GroupeRepository;
import com.sprintpay.kyc.msconfig.repository.NatureClientRepository;
import com.sprintpay.kyc.msconfig.repository.ProfilConfigRepository;
import com.sprintpay.kyc.msconfig.repository.ProfilRepository;
import com.sprintpay.kyc.msconfig.service.ProfilConfigService;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigResponseDTO;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilConfigMapper;
import com.sprintpay.kyc.msconfig.web.error.PieceException;
import com.sprintpay.kyc.msconfig.web.error.ProfilConfigException;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfilConfigServiceImpl implements ProfilConfigService {

    private final ProfilConfigRepository profilConfigRepository;
    private final ProfilRepository profilRepository;
    private final GroupeRepository groupeRepository;
    private final NatureClientRepository natureClientRepository;
    private final ProfilConfigMapper profilConfigMapper;
    private final MstransactionProxy mstransactionProxy;
    private final MsuaaProxy msuaaProxy;

    @Override
    @Transactional
    public ProfilConfigDTO creerProfilConfig(ProfilConfigDTO dto) {
        System.out.println("dto = " + dto);

        if (dto.getNatureClient() == null || dto.getNatureClient().getId() == 0) {
            throw new IllegalArgumentException("L'objet NatureClient ou son ID est manquant");
        }

        if (dto.getProfil() == null || dto.getProfil().getId() == 0) {
            throw new IllegalArgumentException("L'objet Profil ou son ID est manquant");
        }

        if (dto.getGroupe() == null || dto.getGroupe().getId() == 0) {
            throw new IllegalArgumentException("L'objet Groupe ou son ID est manquant");
        }

        Groupe groupe = groupeRepository.findById(dto.getGroupe().getId())
                .orElseThrow(() -> new EntityNotFoundException("Groupe non trouvé"));

        Profil profil = profilRepository.findById(dto.getProfil().getId())
                .orElseThrow(() -> new EntityNotFoundException("Profil non trouvé"));

        NatureClient natureClient = natureClientRepository.findById(dto.getNatureClient().getId())
                .orElseThrow(() -> new EntityNotFoundException("NatureClient non trouvé"));

        ProfilConfig config = new ProfilConfig();
        config.setNbrMaxOperation(dto.getNbrMaxOperation());
        config.setMontantMaxCumule(dto.getMontantMaxCumule());
        config.setMontantMaxParOperation(dto.getMontantMaxParOperation());
        config.setDuree(dto.getDuree());
        config.setProfil(profil);
        config.setGroupe(groupe);
        config.setNatureClient(natureClient);
        config.setServiceId(msuaaProxy.afficherService(dto.getServiceId()).getId());
        config.setTypeOperationId(mstransactionProxy.afficherTypeOperation(dto.getTypeOperationId()).getId());

        ProfilConfig saved = profilConfigRepository.save(config);
        return profilConfigMapper.apply(saved);
    }

    @Override
    public void supprimerProfilConfig(Long id) {
        if (!profilConfigRepository.existsById(id)) {
            throw new PieceException(id);
        }
        profilConfigRepository.deleteById(id);

    }

    @Override
    public List<ProfilConfigResponseDTO> listerProfilConfigs() {
        List<ProfilConfig> profilConfigs = profilConfigRepository.findAll();

        List<ProfilConfigResponseDTO> responseList = new ArrayList<>();

        for (ProfilConfig profilConfig : profilConfigs) {
            ProfilConfigResponseDTO dto = new ProfilConfigResponseDTO();

            // Copier les champs de base
            dto.setId(profilConfig.getId());
            dto.setNbrMaxOperation(profilConfig.getNbrMaxOperation());
            dto.setMontantMaxCumule(profilConfig.getMontantMaxCumule());
            dto.setMontantMaxParOperation(profilConfig.getMontantMaxParOperation());
            dto.setProfil(profilConfig.getProfil());
            dto.setGroupe(profilConfig.getGroupe());
            dto.setNatureClient(profilConfig.getNatureClient());
            dto.setDuree(profilConfig.getDuree());
            dto.setTypeOperation(mstransactionProxy.afficherTypeOperation(profilConfig.getTypeOperationId()));
            dto.setService(msuaaProxy.afficherService(profilConfig.getServiceId()));

            // Ajouter à la liste finale
            responseList.add(dto);
        }

        // Retourner la liste uniquement après traitement complet
        return responseList;
    }



    @Override
    @Transactional
    public ProfilConfigDTO modifierProfilConfig(Long id, ProfilConfigDTO profilConfigDTO) {

        ProfilConfig profilConfig = profilConfigRepository.findById(id)
                .orElseThrow(() -> new ProfilConfigException(id));

        if (profilConfigDTO.getProfil() == null || profilConfigDTO.getProfil().getId() == 0) {
            throw new EntityNotFoundException("ID du profil manquant dans le DTO");
        }

        if (profilConfigDTO.getNatureClient() == null || profilConfigDTO.getNatureClient().getId() == 0) {
            throw new EntityNotFoundException("ID de la natureclient manquant dans le DTO");
        }

        if (profilConfigDTO.getGroupe() == null || profilConfigDTO.getGroupe().getId() == 0) {
            throw new EntityNotFoundException("ID du groupe manquant dans le DTO");
        }

        Groupe groupe = groupeRepository.findById(profilConfigDTO.getGroupe().getId())
                .orElseThrow(() -> new EntityNotFoundException("Groupe non trouvé"));

        Profil profil = profilRepository.findById(profilConfigDTO.getProfil().getId())
                .orElseThrow(() -> new EntityNotFoundException("Profil non trouvé"));
        NatureClient natureClient = natureClientRepository.findById(profilConfigDTO.getNatureClient().getId())
                .orElseThrow(() -> new EntityNotFoundException("Nature_client non trouvé"));

        profilConfig.setNbrMaxOperation(profilConfigDTO.getNbrMaxOperation());
        profilConfig.setMontantMaxCumule(profilConfigDTO.getMontantMaxCumule());
        profilConfig.setMontantMaxParOperation(profilConfigDTO.getMontantMaxParOperation());
        profilConfig.setDuree(profilConfigDTO.getDuree());
//        profilConfig.setTypeOperationId(profilConfigDTO.getTypeOperationId());
//        profilConfig.setServiceId(profilConfigDTO.getServiceId());
        profilConfig.setProfil(profil);
        profilConfig.setGroupe(groupe);
        profilConfig.setNatureClient(natureClient);

        profilConfig.setTypeOperationId(
                mstransactionProxy.afficherTypeOperation(profilConfigDTO.getTypeOperationId()).getId()
        );

        profilConfig.setServiceId(
                msuaaProxy.afficherService(profilConfigDTO.getServiceId()).getId()
        );


        ProfilConfig updated = profilConfigRepository.save(profilConfig);
        return profilConfigMapper.apply(updated);
    }

    @Override
    public ProfilConfigDTO afficherProfilConfig(Long id) {
        Optional<ProfilConfig> profilConfig = profilConfigRepository.findById(id);
        if (profilConfig.isEmpty()) {
            throw new PieceException(id);}
            return profilConfigMapper.apply(profilConfig.get());
        }


}
