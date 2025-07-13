package com.sprintpay.kyc.mspieces.web.rest;

import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import com.sprintpay.kyc.mspieces.service.ValeursPieceService;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceDTO;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceWithUrlDTO;
import jakarta.servlet.annotation.MultipartConfig;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;

@RequestMapping("/api")
@RestController
@RequiredArgsConstructor
public class ValeursPieceController {

    private final ValeursPieceService service;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<List<ValeurPieceDTO>> upload(
            @ModelAttribute ValeurPieceDTO dto
    ) throws Exception {
        List<ValeurPieceDTO> response = service.uploadDocuments(
                dto.getTypePiece(),
                dto.getFaceAvantFiles(),
                dto.getFaceArriereFiles(),
                dto
        );
        System.out.println("type pice : "+ dto.getTypePiece());
        System.out.println("type avant : "+ dto.getFaceAvantFiles());

        System.out.println("type arrière : "+ dto.getFaceArriereFiles());
        System.out.println("valeur des pièces : "+ dto.toString());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


    /** 1) Toutes les pièces d'un client */
    @GetMapping("/client/{clientId}/pieces")
    public ResponseEntity<List<ValeurPieceWithUrlDTO>> recupererPieceCLient(
            @PathVariable Long clientId) {
        return ResponseEntity.ok(service.recupererPieceCLient(clientId));
    }

    /** 2) Pièces d'un client pour un type précis */
    @GetMapping("/client/{clientId}/pieces/{typePiece}")
    public ResponseEntity<List<ValeurPieceWithUrlDTO>> recupererPieceClientParType(
            @PathVariable Long clientId,
            @PathVariable TypePiece typePiece) {
        return ResponseEntity.ok(service.recupererPieceClientParType(clientId, typePiece));
    }

    // 4. Remplacer la pièce expirée et ajouter une nouvelle
    @PostMapping(
            value = "/clients/{clientId}/pieces/{typePiece}/remplacer",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<Void> remplacerPieceExpireeEtAjouterNouvelle(
            @PathVariable Long clientId,
            @PathVariable TypePiece typePiece,
            @ModelAttribute ValeurPieceDTO nouvellePiece
    ) throws Exception {
        service.remplacerEtMettreAJourPiece(clientId, typePiece, nouvellePiece);
        return ResponseEntity.ok().build();
    }




    // 5. Vérifier si toutes les pièces du client sont valides (non expirées)
    @GetMapping("/clients/{clientId}/pieces/valides")
    public ResponseEntity<Boolean> toutesPiecesValides(@PathVariable Long clientId) {
        boolean valides = service.toutesPiecesValides(clientId);
        return ResponseEntity.ok(valides);
    }

}