package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
 
import com.sprintpay.kyc.mstransaction.service.dto.ProfilDTO;

@FeignClient(value = "FeignProfil", url = "http://localhost:8001/api/profil")
public interface FeignServiceProfil {
    
    @GetMapping("/{id}")
    public ProfilDTO afficher(@RequestParam("id") Long id);

}
