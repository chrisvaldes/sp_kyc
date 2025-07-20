package com.sprintpay.kyc.msuaa.repository;

import com.sprintpay.kyc.msuaa.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ServiceRepository extends JpaRepository<Service,Integer> {
}
