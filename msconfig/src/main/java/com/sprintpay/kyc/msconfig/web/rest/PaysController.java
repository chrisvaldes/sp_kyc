package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.NatureClientService;
import com.sprintpay.kyc.msconfig.service.PaysService;
import com.sprintpay.kyc.msconfig.service.ProfilService;
import com.sprintpay.kyc.msconfig.service.criteria.PaysCriteria;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;
import com.sprintpay.kyc.msconfig.service.query.GroupeQueryService;
import com.sprintpay.kyc.msconfig.service.query.PaysQueryService;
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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/pays")
public class PaysController {

    private final PaysService PaysService;
    private final PaysService paysService;
    private final PaysQueryService queryService;


    @PostMapping
    public PaysDTO creerPays(@RequestBody PaysDTO dto) {
        return paysService.creerPays(dto);
    }

    @DeleteMapping("/{id}")
    public void supprimerPays(@PathVariable Long id) { PaysService.supprimerPays(id); }

    @GetMapping
    public ResponseEntity<List<PaysDTO>> listerPays(
            @ParameterObject Pageable pageable,
            @ParameterObject PaysCriteria criteria,
            HttpServletRequest request
    ) {
        Page<PaysDTO> page = queryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request),
                page
        );
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}")
    public PaysDTO modifierPays(@PathVariable Long id, @RequestBody PaysDTO paysDTO) {
        return paysService.modifierPays(id, paysDTO);}

    @GetMapping("/{id}")
    public PaysDTO afficherNatureClient(@PathVariable Long id) {
        return paysService.afficherPays(id);
    }

    @GetMapping("/nom")
    public String name() {
        return"Hello world";
    }
    



}
