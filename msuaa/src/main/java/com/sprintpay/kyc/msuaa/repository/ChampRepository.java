package com.sprintpay.kyc.msuaa.repository;

import com.sprintpay.kyc.msuaa.model.Champ;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChampRepository extends JpaRepository<Champ,Integer> {
    List<Champ> findByServiceId(Long service_id);


}
