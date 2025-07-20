package com.sprintpay.kyc.msconfig.service.mapper;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Piece;
import com.sprintpay.kyc.msconfig.service.dto.PieceDTO;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

    @Component
    public class PieceMapper implements Function<Piece, PieceDTO> {

        @Override
        public PieceDTO apply(Piece piece) {
            PieceDTO dto = new PieceDTO();
            BeanUtils.copyProperties(piece, dto); // Entité → DTO
            return dto;
        }

        public Piece mapToEntity(PieceDTO dto) {
            Piece piece = new Piece();
            BeanUtils.copyProperties(dto, piece); // DTO → Entité
            return piece;
        }
    }

