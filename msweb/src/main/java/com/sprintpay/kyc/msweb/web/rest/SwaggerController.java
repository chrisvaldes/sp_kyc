package com.sprintpay.kyc.msweb.web.rest;

import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;

@RestController
@RequestMapping("/routes")
public class SwaggerController {
    private final DiscoveryClient discoveryClient;


    public SwaggerController(DiscoveryClient discoveryClient) {
        this.discoveryClient = discoveryClient;
    }
    @GetMapping("")
    public Map<String, Object> getRoutes() {
        List<Map<String,String>> services=new ArrayList<Map<String,String>>();
        discoveryClient.getServices().forEach(s->{
            try {
                String url=String.format("services/%s/v3/api-docs",s.toLowerCase());
                Map<String,String> serviceInfo=new HashMap<>();
                serviceInfo.put("url",url);
                serviceInfo.put("name",s);
                services.add(serviceInfo);

            }catch (Exception e){
                e.printStackTrace();
            }
        });
        Map<String,Object> routes=new HashMap<>();
        routes.put("services",services);
        return routes;
    }
}
