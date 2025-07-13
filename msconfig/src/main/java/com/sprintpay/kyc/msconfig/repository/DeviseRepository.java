package com.sprintpay.kyc.msconfig.repository;

import com.sprintpay.kyc.msconfig.model.Devise;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviseRepository extends JpaRepository<Devise, Long>, JpaSpecificationExecutor<Devise> {
    Boolean existsDeviseByCode(String code);
}
