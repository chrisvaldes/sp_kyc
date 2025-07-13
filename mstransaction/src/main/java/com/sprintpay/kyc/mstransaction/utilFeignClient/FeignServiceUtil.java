package com.sprintpay.kyc.mstransaction.utilFeignClient;
 
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(value = "feign", url = "http://localhost:8001/api/pays")
public interface FeignServiceUtil {
    
    @GetMapping("/nom")
    String getName();

}
