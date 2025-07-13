package com.sprintpay.kyc.msuaa.repository;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UtilisateurRepository  extends JpaRepository<Utilisateur, Integer>, JpaSpecificationExecutor<Utilisateur> {
    Optional<Utilisateur> findByEmail(String email);
    Optional<Utilisateur> findByOtp(String otp);

    List<Utilisateur> findAllByIsActiveTrue();




}
