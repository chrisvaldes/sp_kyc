package com.sprintpay.kyc.msconfig.service;

import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;
import com.sprintpay.kyc.msconfig.service.dto.PieceDTO;

import java.util.List;

public interface PieceService {
    PieceDTO creerPiece(PieceDTO pieceDTO);
    void supprimerPiece(Long id);
    List<PieceDTO> listPiece();
    PieceDTO modifierPiece(Long id, PieceDTO pieceDTO);
    PieceDTO afficherPiece(Long id);

}
