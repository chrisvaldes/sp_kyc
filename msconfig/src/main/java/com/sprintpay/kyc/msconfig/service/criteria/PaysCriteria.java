package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.LongFilter;
import tech.jhipster.service.filter.StringFilter;

import java.io.Serializable;

@ParameterObject
public class PaysCriteria implements Serializable, Criteria {

    private StringFilter nom;
    private LongFilter deviseId;
    private LongFilter groupeId;

    public PaysCriteria() {}

    public PaysCriteria(PaysCriteria other) {
        this.nom = other.nom == null ? null : other.nom.copy();
        this.deviseId = other.deviseId == null ? null : other.deviseId.copy();
        this.groupeId = other.groupeId == null ? null : other.groupeId.copy();
    }

    @Override
    public PaysCriteria copy() {
        return new PaysCriteria(this);
    }

    public StringFilter getNom() {
        return nom;
    }

    public void setNom(StringFilter nom) {
        this.nom = nom;
    }

    public LongFilter getDeviseId() {
        return deviseId;
    }

    public void setDeviseId(LongFilter deviseId) {
        this.deviseId = deviseId;
    }

    public LongFilter getGroupeId() {
        return groupeId;
    }

    public void setGroupeId(LongFilter groupeId) {
        this.groupeId = groupeId;
    }
}

