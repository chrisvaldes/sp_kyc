package com.sprintpay.kyc.msconfig.pojo;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TypeOperation {
    private long id;
    private String nom;
    private Long code;
    private boolean isLimitableByConformity;
    private Long service;

}
