package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.service.UtilisateurService;
import com.sprintpay.kyc.msuaa.service.criteria.UserCriteria;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import com.sprintpay.kyc.msuaa.service.query.UserQueryService;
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
@RequestMapping("/api/utilisateur")
public class UserController {

    private final UtilisateurService service;
    private final UserQueryService queryService;

    /** Liste tous les utilisateurs */
    @GetMapping
    public ResponseEntity<List<UtilisateurDTO>> listerUtilisateur(@ParameterObject  Pageable pageable, UserCriteria criteria) {

        Page<UtilisateurDTO> pages=queryService.findByCritria(criteria,pageable);
        HttpHeaders httpHeaders= PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(),pages);

        return ResponseEntity.ok().headers(httpHeaders).body(pages.getContent());
    }
    @GetMapping("/count")
    public ResponseEntity<Long> count(UserCriteria criteria) {
        return ResponseEntity.ok().body(queryService.countByCriteria(criteria));
    }

    /** Met à jour un utilisateur existant */
    @PutMapping("/{id}")
    public ResponseEntity<UtilisateurDTO> modifierUtilisateur(
            @PathVariable Long id,
            @RequestBody UtilisateurDTO dto
    ) {
        UtilisateurDTO updated = service.modifierUtilisateur(id, dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/desactivate/{id}")
    public ResponseEntity<Void> desactiverUtilisateur(@PathVariable Integer id) {
        service.desactiverUtilisateur(id);
        return ResponseEntity.noContent().build(); // HTTP 204 No Content
    }






}
