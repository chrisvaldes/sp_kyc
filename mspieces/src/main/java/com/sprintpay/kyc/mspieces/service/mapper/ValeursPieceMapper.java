package com.sprintpay.kyc.mspieces.service.mapper;

import com.sprintpay.kyc.mspieces.model.ValeursPiece;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.function.Function;

@Component
public class ValeursPieceMapper implements Function<ValeursPiece,ValeurPieceDTO> {
    @Override
    public ValeurPieceDTO apply(ValeursPiece entity) {
        if (entity == null) {
            return null;
        }

        ValeurPieceDTO dto = new ValeurPieceDTO();
        // Copie des propriétés simples (typePiece, dates, lieuDelivrance, autorite, clientId, nom, faceAvant, faceArriere, dateUpload)
        BeanUtils.copyProperties(entity, dto);
        // Les champs faceAvantFiles et faceArriereFiles restent à null (on ne les copie pas depuis l'entité)
        return dto;
    }

    /**
     * Construit une entité ValeursPiece à partir du DTO.
     * N’inclut pas nom/faceAvant/faceArriere/dateUpload, gérés par le service de stockage MinIO.
     */
    public ValeursPiece mapToEntity(ValeurPieceDTO dto) {
        if (dto == null) {
            return null;
        }

        ValeursPiece entity = new ValeursPiece();
        // On copie tous les champs SAUF ceux qu'on set manuellement après
        BeanUtils.copyProperties(
                dto,
                entity,
                "nom",
                "faceAvant",
                "faceArriere",
                "dateUpload"
        );

        // 👇 Ajoute ces lignes manuellement
        entity.setNom(dto.getNom());
        entity.setFaceAvant(dto.getFaceAvant());
        entity.setFaceArriere(dto.getFaceArriere());
        entity.setDateUpload(dto.getDateUpload());
        entity.setPhoto(dto.getPhoto()); // si tu stockes aussi la photo dans la table

        return entity;
    }

}
