package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.Profil;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfilRepository extends JpaRepository<Profil, Long>, JpaSpecificationExecutor<Profil> {
    Boolean existsProfilConfigByNom(String nom);
}
