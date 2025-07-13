package com.sprintpay.kyc.mstransaction.utilFeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import com.sprintpay.kyc.mstransaction.service.dto.ProfilConfigDTO;

@FeignClient(value = "FeignProfilConfig", url = "http://localhost:8001/api/profilconfig")
public interface FeignServiceProfilConfig {

    @GetMapping("/{profilId}/{natureClientId}")
    public ProfilConfigDTO profilConformite(@PathVariable Long profilId, @PathVariable Long natureClientId);

}
