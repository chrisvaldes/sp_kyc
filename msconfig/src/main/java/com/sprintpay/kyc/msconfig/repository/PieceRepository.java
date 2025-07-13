package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Piece;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PieceRepository extends JpaRepository<Piece, Long> {
    Piece findPieceByNom(String nom);
    Boolean existsPieceByNom(String nom);
}
