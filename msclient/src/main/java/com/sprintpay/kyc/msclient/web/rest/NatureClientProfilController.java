package com.sprintpay.kyc.msclient.web.rest;


import com.sprintpay.kyc.msclient.service.NatureClientProfilService;
import com.sprintpay.kyc.msclient.service.dto.NatureClientProfilDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/service/natureClientProfil")
@Slf4j
public class NatureClientProfilController {

    private final NatureClientProfilService natureClientProfilService;

    @PostMapping
    public NatureClientProfilDTO createNatureClientProfil(@RequestBody NatureClientProfilDTO natureClientProfilDTO) {
        return natureClientProfilService.creerNatureClientProfil(natureClientProfilDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerNatureClientProfil(@PathVariable Long id) {
        natureClientProfilService.supprimerNatureClientProfil(id);
        return ResponseEntity.noContent().build(); // HTTP 204
    }

    @GetMapping
    public List<NatureClientProfilDTO> listerNatureClientProfil() {
        return natureClientProfilService.listerNatureClientProfil();
    }

    @GetMapping("/{id}")
    public NatureClientProfilDTO afficherNatureClientProfil(@PathVariable Long id) {
        return natureClientProfilService.afficherNatureClientProfil(id);
    }


}
