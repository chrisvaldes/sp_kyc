package com.sprintpay.kyc.msuaa.repository;

import com.sprintpay.kyc.msuaa.model.ValeurChamp;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ValeurChampRepository extends JpaRepository<ValeurChamp,Integer> {
    List<ValeurChamp> findByIdClient(long idClient);

}
