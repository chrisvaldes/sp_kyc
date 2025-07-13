package com.sprintpay.kyc.mspieces.service.mapper;

public interface EntityMapper<D, E> {
    E toEntity(D dto);
    D toDto(E entity);
}