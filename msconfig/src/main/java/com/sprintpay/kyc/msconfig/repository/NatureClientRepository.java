package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Profil;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface NatureClientRepository extends JpaRepository<NatureClient, Long>, JpaSpecificationExecutor<NatureClient> {
    Boolean existsNatureClientByNom(String nom);

//    Optional<NatureClient> findByProfil(Profil profil);
}

