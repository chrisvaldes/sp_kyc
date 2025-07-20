package com.sprintpay.kyc.msresgistry;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@EnableEurekaServer
@SpringBootApplication
public class MsresgistryApplication {

	public static void main(String[] args) {
		SpringApplication.run(MsresgistryApplication.class, args);
	}

}
