package com.sprintpay.kyc.mspieces.service.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;

import lombok.Data;

import java.time.LocalDate;
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ValeurPieceDTO {
    @Transient
    private MultipartFile[] faceAvantFiles;    // réception des fichiers recto :contentReference[oaicite:4]{index=4}
    @Transient
    private MultipartFile[] faceArriereFiles;  // réception des fichiers verso

    private TypePiece typePiece;
    private String lieuDelivrance;
    private String autorite;

    @DateTimeFormat(pattern = "yyyy-M-d")
    private LocalDate dateDelivrance;          // format attendu "YYYY-MM-DD" :contentReference[oaicite:5]{index=5}

    @DateTimeFormat(pattern = "yyyy-M-d")
    private LocalDate dateExpiration;          // idem

    private Long clientId;

    private MultipartFile photoClient;
    
    private String photo;


    // ——— Champs OUTPUT générés serveur ———
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String nom;                        // généré selon pattern bucket_UUID[_single|_double]

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String faceAvant;                  // URL MinIO pour la face avant

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String faceArriere;                // URL MinIO pour la face arrière

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private LocalDate dateUpload;
}
