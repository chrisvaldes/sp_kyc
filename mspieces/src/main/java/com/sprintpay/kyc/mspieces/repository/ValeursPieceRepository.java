package com.sprintpay.kyc.mspieces.repository;

import com.sprintpay.kyc.mspieces.model.ValeursPiece;
import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceWithUrlDTO;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.FluentQuery;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.function.Function;

@Repository
public interface ValeursPieceRepository extends JpaRepository<ValeursPiece,Long> {


    List<ValeursPiece> findByClientId(Long clientId);
    List<ValeursPiece> findByClientIdAndTypePiece(Long clientId, TypePiece typePiece);

    List<ValeursPiece> findByClientIdAndTypePieceAndDateExpirationBefore(Long clientId, TypePiece typePiece, LocalDate date);

}
