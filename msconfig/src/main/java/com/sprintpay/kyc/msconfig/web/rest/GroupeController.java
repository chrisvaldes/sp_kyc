package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.GroupeService;
import com.sprintpay.kyc.msconfig.service.criteria.GroupeCriteria;
import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;
import com.sprintpay.kyc.msconfig.service.query.DeviseQueryService;
import com.sprintpay.kyc.msconfig.service.query.GroupeQueryService;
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
@RequestMapping("/api/groupe")
public class GroupeController {

    private final GroupeService groupeService;
    private final GroupeQueryService queryService;


    public GroupeController(GroupeService groupeService, GroupeQueryService queryService) {
        this.groupeService = groupeService;
        this.queryService = queryService;
    }

    @PostMapping
    public GroupeDTO creerGroupe(@RequestBody GroupeDTO groupeDTO) { return groupeService.creerGroupe(groupeDTO);
    }

    @DeleteMapping("/{id}")
    public void supprimerGroupe(@PathVariable Long id) {
        groupeService.supprimerGroupe(id);
    }

    @GetMapping
    public ResponseEntity<List<GroupeDTO>> listerGroupes(
            @ParameterObject Pageable pageable,
            @ParameterObject GroupeCriteria criteria,
            HttpServletRequest request
    ) {
        Page<GroupeDTO> page = queryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request), page
        );
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}")
    public GroupeDTO modifierGroupe(@PathVariable Long id, @RequestBody GroupeDTO groupeDTO) {
        return groupeService.modifierGroupe(id, groupeDTO);
    }

    @GetMapping("/{id}")
    public GroupeDTO getGroupe(@PathVariable Long id) {
        return groupeService.afficherGroupe(id);
    }

}