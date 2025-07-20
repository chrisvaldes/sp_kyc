package com.sprintpay.kyc.msclient.repository;

import com.sprintpay.kyc.msclient.model.AutreChamps;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AutreChampsRepository extends JpaRepository<AutreChamps, Long> {
}
