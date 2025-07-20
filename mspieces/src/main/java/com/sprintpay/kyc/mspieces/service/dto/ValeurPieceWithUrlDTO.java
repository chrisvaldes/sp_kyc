package com.sprintpay.kyc.mspieces.service.dto;

import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ValeurPieceWithUrlDTO {
    private Long id;
    private String nom;
    private TypePiece typePiece;
    private String lieuDelivrance;
    private String autorite;
    private LocalDate dateDelivrance;
    private LocalDate dateExpiration;
    private LocalDate dateUpload;
    private Long clientId;

    // URLs pré-signées pour téléchargement
    private String faceAvantUrl;
    private String faceArriereUrl;
    private String photoClientUrl;

}
