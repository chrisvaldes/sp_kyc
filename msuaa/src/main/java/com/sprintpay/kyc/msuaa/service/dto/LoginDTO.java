package com.sprintpay.kyc.msuaa.service.dto;

import lombok.*;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LoginDTO {
    private String email;
   private String motDePasse;
    private Boolean rememberMe;

}
