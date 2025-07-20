package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.service.dto.ValeurChampDTO;

import java.util.List;

public interface ValeurChampService {
        List<ValeurChampDTO> findAll();
        ValeurChampDTO findById(Integer id);
        ValeurChampDTO create(ValeurChampDTO dto);
        ValeurChampDTO update(Integer id, ValeurChampDTO dto);
        void delete(Integer id);
        List<ValeurChampDTO> getValeurChampsByClientId(long idClient);



}
