package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface GroupeRepository extends JpaRepository<Groupe, Long>, JpaSpecificationExecutor<Groupe> {
    Boolean existsGroupeByNom(String nom);
}


