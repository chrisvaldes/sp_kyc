package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.model.Champ;
import com.sprintpay.kyc.msuaa.service.ChampService;
import com.sprintpay.kyc.msuaa.service.dto.ChampDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ChampController {
    private final ChampService champService;

    /** Crée un nouveau champ */
    @PostMapping("/champ")
    public ResponseEntity<ChampDTO> creerChamp(@RequestBody ChampDTO champDTO) {
        champDTO.setId(null);
        ChampDTO champ = champService.creerChamp(champDTO);
        return ResponseEntity.ok(champ);
    }

    /** Récupère un champ par son ID */
//    @GetMapping("/champ/{id}")
//    public ResponseEntity<ChampDTO> recupererChampParId(@PathVariable Long id) {
//        ChampDTO dto = champService.recupererChampParId(id);
//        return ResponseEntity.ok(dto);
//    }

    @GetMapping("/champservice/{serviceId}")
    public ResponseEntity<List<Champ>> getChampsByServiceId(@PathVariable Long serviceId) {
        List<Champ> champs = champService.getChampsByServiceId(serviceId);
        if (champs.isEmpty()) {
            return ResponseEntity.noContent().build(); // Retourne 204 No Content si aucune donnée n'est trouvée
        }
        return ResponseEntity.ok(champs); // Retourne 200 OK avec la liste des champs
    }



    /** Récupère la liste de tous les champs */
    @GetMapping("/champs")
    public ResponseEntity<List<ChampDTO>> listerChamp() {
        List<ChampDTO> list = champService.listerChamp();
        return ResponseEntity.ok(list);
    }

    /** Met à jour un champ existant */
//    @PutMapping("/champ/{id}")
//    public ResponseEntity<ChampDTO> modifierChamp(
//            @PathVariable Long id,
//            @RequestBody ChampDTO dto) {
//
//        ChampDTO updated = champService.modifierChamp(id, dto);
//        return ResponseEntity.ok(updated);
//    }

    /** Supprime un champ */
    @DeleteMapping("/champ/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        champService.supprimer(id);
        return ResponseEntity.noContent().build();
    }
}
