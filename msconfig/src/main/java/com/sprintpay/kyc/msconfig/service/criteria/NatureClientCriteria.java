package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.StringFilter;
import tech.jhipster.service.filter.LongFilter;

import java.io.Serializable;

@ParameterObject
public class NatureClientCriteria implements Serializable, Criteria {

    private StringFilter nom;
    private LongFilter serviceId;
    private LongFilter profilId;

    public NatureClientCriteria() {}

    public NatureClientCriteria(NatureClientCriteria other) {
        this.nom = other.nom == null ? null : other.nom.copy();
//        this.serviceId = other.serviceId == null ? null : other.serviceId.copy();
//        this.profilId = other.profilId == null ? null : other.profilId.copy();
    }

    @Override
    public NatureClientCriteria copy() {
        return new NatureClientCriteria(this);
    }

    public StringFilter getNom() {
        return nom;
    }

    public void setNom(StringFilter nom) {
        this.nom = nom;
    }

//    public LongFilter getServiceId() {
//        return serviceId;
//    }
//
//    public void setServiceId(LongFilter serviceId) {
//        this.serviceId = serviceId;
//    }
//
//    public LongFilter getProfilId() {
//        return profilId;
//    }
//
//    public void setProfilId(LongFilter profilId) {
//        this.profilId = profilId;
//    }

}

