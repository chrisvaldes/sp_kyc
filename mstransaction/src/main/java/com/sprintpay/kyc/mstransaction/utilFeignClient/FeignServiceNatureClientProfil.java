package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.sprintpay.kyc.mstransaction.service.dto.NatureClientDTO;

@FeignClient(value = "FeignClientProfil", url = "http://localhost:8001/api/natureclient")
public interface FeignServiceNatureClientProfil {

    @GetMapping("/{id}")
    public NatureClientDTO afficherNatureClient(@RequestParam("id") Long id);

}