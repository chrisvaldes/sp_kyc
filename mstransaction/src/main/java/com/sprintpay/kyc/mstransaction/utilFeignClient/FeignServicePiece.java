package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(value = "FeignPiece", url = "http://localhost:8001/api/piece")
public interface FeignServicePiece {
    
    @GetMapping("/{id}")
    public boolean piecesValide(@RequestParam("id") Long id);
    
}
 