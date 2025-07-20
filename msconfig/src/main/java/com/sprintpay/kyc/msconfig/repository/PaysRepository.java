package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Pays;
import com.sprintpay.kyc.msconfig.model.Profil;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface PaysRepository extends JpaRepository<Pays, Long>, JpaSpecificationExecutor<Pays> {
   Pays findPaysByNom(String nom);
    Boolean existsPaysByNom(String nom);

}
