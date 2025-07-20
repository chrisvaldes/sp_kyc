package com.sprintpay.kyc.mstransaction.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sprintpay.kyc.mstransaction.model.TypeOperation; 

@Repository
public interface TypeOperationRepository extends JpaRepository<TypeOperation, Long> {
    
}
