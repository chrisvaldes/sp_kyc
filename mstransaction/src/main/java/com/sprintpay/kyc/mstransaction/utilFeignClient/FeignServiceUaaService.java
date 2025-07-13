package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import com.sprintpay.kyc.mstransaction.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ServiceDTO;

@FeignClient(value = "FeignServiceUaa",  url = "http://localhost:8002/api")
public interface FeignServiceUaaService {

    @GetMapping("/{id}")
    ServiceDTO recupererServiceParId(@PathVariable ("id") Long id);
    
}
