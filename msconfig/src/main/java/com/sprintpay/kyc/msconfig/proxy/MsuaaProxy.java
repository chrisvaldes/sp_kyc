package com.sprintpay.kyc.msconfig.proxy;

import com.sprintpay.kyc.msconfig.pojo.Service;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "spkycmsuaa", url = "http://localhost:8000/services/spkycmsuaa" )
public interface MsuaaProxy {

    @GetMapping("/api/{id}")
    Service afficherService (@PathVariable Long id);

}
