package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.NatureClientService;
import com.sprintpay.kyc.msconfig.service.criteria.NatureClientCriteria;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.query.GroupeQueryService;
import com.sprintpay.kyc.msconfig.service.query.NatureClientQueryService;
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
@RequestMapping("/api/natureclient")

public class NatureClientController {

    private final NatureClientService natureClientService;
    private final NatureClientQueryService queryService;


    @PostMapping
    public ResponseEntity<NatureClientDTO> creerNatureClient(@RequestBody NatureClientDTO natureClientDTO) {
        NatureClientDTO created = natureClientService.creerNatureClient(natureClientDTO);
//        System.out.println("------------- profil id : "+ created.getProfil().getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Long id) {
        natureClientService.supprimerNatureClient(id);
    }

    @GetMapping
    public ResponseEntity<List<NatureClientDTO>> listerNatureClients(
            @ParameterObject Pageable pageable,
            @ParameterObject NatureClientCriteria criteria,
            HttpServletRequest request
    ) {
        Page<NatureClientDTO> page = queryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request),
                page
        );
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}")
    public NatureClientDTO modifier(@PathVariable Long id, @RequestBody NatureClientDTO dto) {
        return natureClientService.modifierNatureClient(id, dto);}

    @GetMapping("/{id}")
    public NatureClientDTO afficherNatureClient(@PathVariable Long id) {
        return natureClientService.afficherNatureClient(id);
    }
}
