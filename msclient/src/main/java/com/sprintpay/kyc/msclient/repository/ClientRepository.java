package com.sprintpay.kyc.msclient.repository;

import com.sprintpay.kyc.msclient.model.Client;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long>, JpaSpecificationExecutor<Client> {
    // Corrected: Added a comma between JpaRepository and JpaSpecificationExecutor

    boolean existsByEmailOrNumeroCni(String email,Long numeroCni);

    List<Client> findAllByIsblaclist(Boolean isblaclist);
    Optional<Client> findByNumeroCni(Long numeroCni);
    Optional<Client> findByTelephone(String numero);
    // List<Client> findByIsFromWebTrueAndVueParAdminFalse();
    List<Client> findByIsFromWebTrueAndVueParAdminFalseOrderByDateCreationDesc();

    long countByIsFromWebTrueAndVueParAdminFalse();



}
