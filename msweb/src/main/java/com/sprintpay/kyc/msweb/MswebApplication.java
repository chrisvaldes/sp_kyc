package com.sprintpay.kyc.msweb;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient
@SpringBootApplication
public class MswebApplication {

	public static void main(String[] args) {
		SpringApplication.run(MswebApplication.class, args);
	}

}
  