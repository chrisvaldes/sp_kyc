package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import com.sprintpay.kyc.mstransaction.service.dto.ClientDTO;

@FeignClient(value = "FeignClient", url = "http://localhost:8003/api/client")
public interface FeignServiceClient {

    @GetMapping("/{id}")
    public ClientDTO afficherClient(@RequestParam("id") Long expediteurId);

    @GetMapping("/by-cni/{numeroCni}")
    public ClientDTO getClientByNumeroCni(@PathVariable Long numeroCni);

}
