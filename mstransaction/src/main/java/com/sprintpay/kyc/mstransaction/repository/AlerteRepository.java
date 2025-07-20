package com.sprintpay.kyc.mstransaction.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.sprintpay.kyc.mstransaction.model.Alerte;

import org.springframework.transaction.annotation.Transactional;

@Repository
public interface AlerteRepository extends JpaRepository<Alerte, Long> {

    long countByLueFalse();

    @Modifying
    @Transactional
    @Query("UPDATE Alerte a SET a.lue = true WHERE a.lue = false")
    void marquerToutCommeLu();

    @Modifying
    @Transactional
    @Query("UPDATE Alerte a SET a.lue = true WHERE a.id = :id")
    void marquerCommeLue(@Param("id") Long id);

}
