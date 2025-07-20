package com.sprintpay.kyc.mspieces.model;

import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ValeursPiece {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private TypePiece typePiece;
  private String nom;
  private String faceAvant;
  private String faceArriere;
  @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
  private LocalDate dateDelivrance;
  @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
  private LocalDate dateExpiration;
  private String lieuDelivrance;
  private String autorite;
  @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
  private LocalDate dateUpload;

  private String photo; // Contient le chemin dans MinIO : "photo/photo_client_123.jpg"


  // --- NOUVEAU ---
  /** Identifiant du client provenant d'un autre microservice */
  private Long clientId;
}
