package com.sprintpay.kyc.msclient.web.rest;


import com.sprintpay.kyc.msclient.service.AutreChampsService;
import com.sprintpay.kyc.msclient.service.dto.AutreChampsDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/autre-champs")
public class AutreChampsController {

    private final AutreChampsService autreChampsService;


    @PostMapping
    public AutreChampsDTO créer(@RequestBody AutreChampsDTO dto) {
        return autreChampsService.creerautreChamps(dto);
    }

    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Long id) {
        autreChampsService.supprimerautreChamps(id);
    }

    @GetMapping
    public List<AutreChampsDTO> lister() {
        return autreChampsService.listerautreChamps();
    }

    @PutMapping("/{id}")
    public AutreChampsDTO modifier(@PathVariable Long id, @RequestBody AutreChampsDTO dto) {
        return autreChampsService.modifierautreChamps(id, dto);
    }

    @GetMapping("/{id}")
    public AutreChampsDTO afficherautreChamps(@PathVariable Long id) {
        return autreChampsService.afficherautreChamps(id);
    }

}
