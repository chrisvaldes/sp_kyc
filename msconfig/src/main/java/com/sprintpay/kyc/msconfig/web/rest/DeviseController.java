package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.DeviseService;
import com.sprintpay.kyc.msconfig.service.criteria.DeviseCriteria;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;
import com.sprintpay.kyc.msconfig.service.query.DeviseQueryService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.PaginationUtil;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/devise") 
public class DeviseController {

    private final DeviseService deviseService;
    private final DeviseQueryService queryService;


    @PostMapping
    public DeviseDTO creerDevise(@RequestBody DeviseDTO deviseDTO) {
       System.out.println(deviseDTO);
        return deviseService.creerDevise(deviseDTO);
    }

    @DeleteMapping("/{id}")
    public void supprimerDevise(@PathVariable Long id) { deviseService.supprimerDevise(id);}

    @GetMapping
    public ResponseEntity<List<DeviseDTO>> listerClients(
            @ParameterObject Pageable pageable,
            @ParameterObject DeviseCriteria criteria,
            HttpServletRequest request
    ) {
        Page<DeviseDTO> page = queryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request),
                page
        );
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}")
    public DeviseDTO modifierDevise(@PathVariable Long id, @RequestBody DeviseDTO deviseDTO) {
        return deviseService.modifierDevise(id, deviseDTO);
    }

    @GetMapping("/{id}")
    public DeviseDTO getDevise(@PathVariable Long id) {
        return deviseService.afficherDevise(id);
    }


}
