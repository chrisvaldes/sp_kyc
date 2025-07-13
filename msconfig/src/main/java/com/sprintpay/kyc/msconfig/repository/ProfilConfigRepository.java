package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfilConfigRepository
        extends JpaRepository<ProfilConfig, Long>, JpaSpecificationExecutor<ProfilConfig> {

    boolean existsByProfil(Profil profil);

    // @Query("""
    //             SELECT p
    //             FROM ProfilConfig p
    //             WHERE p.natureClient.id = :natureclient_id AND p.profil.id = :profil_id
    //         """)
    // ProfilConfig findByProfil_IdAndNatureClient_Id(
    //         @Param("natureclient_id") Long natureclient_id,
    //         @Param("profil_id") Long profil_id);
    ProfilConfig findByNatureClient_IdAndProfil_Id(Long natureClientId, Long profilId);

}
