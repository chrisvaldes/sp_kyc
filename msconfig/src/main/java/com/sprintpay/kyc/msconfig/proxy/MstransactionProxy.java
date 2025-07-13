package com.sprintpay.kyc.msconfig.proxy;

import com.sprintpay.kyc.msconfig.pojo.TypeOperation;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "${microservice.name}", url = "${gateway.client.url}/${microservice.name}" )
public interface MstransactionProxy {

    @GetMapping("/api/typeoperation/{id}")
    TypeOperation afficherTypeOperation(@PathVariable  Long id) ;

}
