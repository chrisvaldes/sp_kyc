package com.sprintpay.kyc.msconfig.service.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;



public class DeviseDTO {

    private long id;
    private String code;
    private String nom;
    private long applicationId;

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(long applicationId) {
        this.applicationId = applicationId;
    }
}
