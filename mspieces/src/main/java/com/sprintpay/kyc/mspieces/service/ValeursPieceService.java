package com.sprintpay.kyc.mspieces.service;

import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceDTO;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceWithUrlDTO;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ValeursPieceService {
    List<ValeurPieceDTO> uploadDocuments(
            TypePiece typePiece,
            MultipartFile[] faceAvant,
            MultipartFile[] faceArriere,
            ValeurPieceDTO metaInit
    ) throws Exception;



    List<ValeurPieceWithUrlDTO> recupererPieceCLient(Long clientId);
    List<ValeurPieceWithUrlDTO> recupererPieceClientParType(Long clientId, TypePiece typePiece);
    void remplacerPieceExpireeEtAjouterNouvelle(Long clientId, TypePiece typePiece, ValeurPieceDTO nouvellePiece) throws Exception;

    boolean toutesPiecesValides(Long clientId);
    public void remplacerEtMettreAJourPiece(Long clientId, TypePiece typePiece, ValeurPieceDTO nouvellePiece) throws Exception ;


}
