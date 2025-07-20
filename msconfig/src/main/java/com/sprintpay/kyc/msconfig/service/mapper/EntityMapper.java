package com.sprintpay.kyc.msconfig.service.mapper;

import jakarta.persistence.EntityManager;

public interface EntityMapper<D, E> {
    E toEntity(D dto);
    D toDto(E entity);
}

