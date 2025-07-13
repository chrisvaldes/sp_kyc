package com.sprintpay.kyc.msconfig;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@EnableFeignClients
@ComponentScan(basePackages = "com.sprintpay.kyc")
public class MsconfigApplication {

	public static void main(String[] args) {
		SpringApplication.run(MsconfigApplication.class, args);
	}

}
