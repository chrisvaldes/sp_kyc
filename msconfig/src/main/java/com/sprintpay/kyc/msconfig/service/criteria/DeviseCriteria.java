package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.StringFilter;

import java.io.Serializable;
@ParameterObject
public class DeviseCriteria implements Serializable, Criteria {

    @Override
    public Criteria copy() {
        return null;
    }

    public DeviseCriteria() { }

    private StringFilter code;
    private StringFilter nom;

    public DeviseCriteria(DeviseCriteria other) {
        this.code = other.code == null ? null : other.code.copy();
        this.nom = other.nom == null ? null : other.nom.copy();
    }

    public StringFilter getNom() { return nom; };

    public void setNom(StringFilter nom) {
        this.nom = nom;
    };

    public StringFilter getCode() {
        return code;
    }

    public void setCode(StringFilter code) {
        this.code = code;
    }


}
