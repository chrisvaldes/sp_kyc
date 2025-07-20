package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.model.ProfilConfig;
import com.sprintpay.kyc.msconfig.repository.ProfilConfigRepository;
import com.sprintpay.kyc.msconfig.service.ProfilConfigService;
import com.sprintpay.kyc.msconfig.service.criteria.ProfilConfigCriteria;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigResponseDTO;
import com.sprintpay.kyc.msconfig.service.impl.ProfilConfigServiceImpl;
import com.sprintpay.kyc.msconfig.service.query.GroupeQueryService;
import com.sprintpay.kyc.msconfig.service.query.ProfilConfigQueryService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.PaginationUtil;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/profilconfig")
public class ProfilConfigController {

    private final ProfilConfigService profilConfigService;
    @Autowired
    private final ProfilConfigServiceImpl profilConfigServiceImpl;
    private final ProfilConfigQueryService queryService;
    @Autowired
    private final ProfilConfigRepository profilConfigRepository;

    @PostMapping
    public ProfilConfigDTO creerProfilConfig(@RequestBody ProfilConfigDTO profilConfigDTO) {
        return profilConfigService.creerProfilConfig(profilConfigDTO);
    }

    @DeleteMapping("/{id}")
    public void supprimerProfilConfig(@PathVariable Long id) {
        profilConfigService.supprimerProfilConfig(id);
    }

    @GetMapping
    public ResponseEntity<List<ProfilConfigResponseDTO>> listerTousLesProfilConfigs() {
        System.out.println("dans le controller de profilconfig");
        List<ProfilConfigResponseDTO> liste = profilConfigServiceImpl.listerProfilConfigs();
        return ResponseEntity.ok(liste);
    }


    @PutMapping("/{id}")
    public ProfilConfigDTO modifierProfilConfig(@PathVariable Long id, @RequestBody ProfilConfigDTO profilConfigDTO) {
        return profilConfigService.modifierProfilConfig(id, profilConfigDTO);
    }

    @GetMapping("/{id}")
    public ProfilConfigDTO afficherProfilConfig(@PathVariable Long id) {
        return profilConfigService.afficherProfilConfig(id);
    }

    @GetMapping("/{profilId}/{natureClientId}")
    public ProfilConfig afficherProfilConfigParProfilNatureClientService(@PathVariable Long profilId,
            @PathVariable Long natureClientId) {
                ProfilConfig profilConfig = profilConfigRepository.findByNatureClient_IdAndProfil_Id(profilId, natureClientId);
        return profilConfigRepository.findByNatureClient_IdAndProfil_Id(profilId, natureClientId);
    }

}
