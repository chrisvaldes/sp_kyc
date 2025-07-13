package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.DeviseService;
import com.sprintpay.kyc.msconfig.service.ProfilService;
import com.sprintpay.kyc.msconfig.service.criteria.ProfilCriteria;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;
import com.sprintpay.kyc.msconfig.service.query.GroupeQueryService;
import com.sprintpay.kyc.msconfig.service.query.ProfilQueryService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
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
@RequestMapping("/api/profil")
public class ProfilController {

    private final ProfilService profilService;
    private final ProfilQueryService queryService;


    @PostMapping
    public ResponseEntity<ProfilDTO> creerProfil(@RequestBody ProfilDTO profilDTO) {
        ProfilDTO created = profilService.creerProfil(profilDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Long id) {
        profilService.supprimerProfil(id);
    }

    @GetMapping
    public ResponseEntity<List<ProfilDTO>> listerProfils(
            @ParameterObject Pageable pageable,
            @ParameterObject ProfilCriteria criteria,
            HttpServletRequest request
    ) {
        Page<ProfilDTO> page = queryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request),
                page
        );
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}")
    public ProfilDTO modifier(@PathVariable Long id, @RequestBody ProfilDTO dto) {
        return profilService.modifierProfil(id, dto);
    }

    @GetMapping("/{id}")
    public ProfilDTO afficherProfil(@PathVariable Long id) {
        return profilService.afficherProfil(id);
    }




}
