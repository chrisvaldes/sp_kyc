package com.sprintpay.kyc.msclient;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@EnableFeignClients
@SpringBootApplication

public class MsclientApplication {

	public static void main(String[] args) {

		SpringApplication.run(MsclientApplication.class, args);
	}

}
