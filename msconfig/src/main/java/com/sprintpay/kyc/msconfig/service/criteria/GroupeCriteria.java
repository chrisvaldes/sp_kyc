package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.StringFilter;

import java.io.Serializable;

@ParameterObject
public class GroupeCriteria implements Serializable, Criteria {

    private StringFilter nom;

    public GroupeCriteria() {}

    public GroupeCriteria(GroupeCriteria other) {
        this.nom = other.nom == null ? null : other.nom.copy();
    }

    @Override
    public GroupeCriteria copy() {
        return new GroupeCriteria(this);
    }

    public StringFilter getNom() {
        return nom;
    }

    public void setNom(StringFilter nom) {
        this.nom = nom;
    }
}
