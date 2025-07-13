package com.sprintpay.kyc.msclient.repository;

import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.service.mapper.NatureClientProfilMapper;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface NatureClientProfilRepository extends JpaRepository<NatureClientProfil, Long> {
    boolean existsById(Long id); // déjà fourni par JpaRepository
    Optional<NatureClientProfil> findByIdClient(Long idClient);


}

