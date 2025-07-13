package com.sprintpay.kyc.msclient.proxy;

import com.sprintpay.kyc.msclient.pojo.NatureClient;
import com.sprintpay.kyc.msclient.pojo.Profil;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
@FeignClient(name = "${microservice.name}", url = "${gateway.client.url}/${microservice.name}" )
public interface MsConfigProxy {

    @GetMapping("/api/natureclient/{id}")
     NatureClient afficherNatureClient(@PathVariable Long id) ;

    @GetMapping("/api/profil/{id}")
    Profil afficherProfil(@PathVariable Long id);

}
