package com.sprintpay.kyc.msconfig.web.rest;

import com.sprintpay.kyc.msconfig.service.PieceService;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;
import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;
import com.sprintpay.kyc.msconfig.service.dto.PieceDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/piece")
public class PieceController {

    private final PieceService pieceService;

    @PostMapping
    public PieceDTO creerPiece(@RequestBody PieceDTO pieceDTO) {
        return pieceService.creerPiece(pieceDTO);
    }

    @DeleteMapping("/{id}")
    public void supprimerPiece(@PathVariable Long id) {
        pieceService.supprimerPiece(id);
    }

    @GetMapping
    public List<PieceDTO> listerPiece() { return pieceService.listPiece();}

    @PutMapping("/{id}")
    public PieceDTO modifierPiece(@PathVariable Long id, @RequestBody PieceDTO pieceDTO) {
        return pieceService.modifierPiece(id, pieceDTO);
    }

    @GetMapping("/{id}")
    public PieceDTO afficherPiece(@PathVariable Long id) {
        return pieceService.afficherPiece(id);
    }



}
