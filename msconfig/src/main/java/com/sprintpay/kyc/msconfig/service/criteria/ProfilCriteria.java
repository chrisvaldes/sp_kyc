package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.LongFilter;
import tech.jhipster.service.filter.StringFilter;

import java.io.Serializable;

@ParameterObject
public class ProfilCriteria implements Serializable, Criteria {

    private StringFilter nom;
    private LongFilter niveau;

    public ProfilCriteria() {}

    public ProfilCriteria(ProfilCriteria other) {
        this.nom = other.nom == null ? null : other.nom.copy();
        this.niveau = other.niveau == null ? null : other.niveau.copy();
    }

    @Override
    public ProfilCriteria copy() {
        return new ProfilCriteria(this);
    }

    public StringFilter getNom() {
        return nom;
    }

    public void setNom(StringFilter nom) {
        this.nom = nom;
    }

    public LongFilter getNiveau() {
        return niveau;
    }

    public void setNiveau(LongFilter niveau) {
        this.niveau = niveau;
    }
}

