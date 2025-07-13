package com.sprintpay.kyc.msconfig.service.criteria;

import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.LongFilter;

import java.io.Serializable;

@ParameterObject
public class ProfilConfigCriteria implements Serializable, Criteria {

    private LongFilter nbrMaxOperation;
    private LongFilter montantMaxCumule;
    private LongFilter montantMaxParOperation;
    private LongFilter typeOperationId;
    private LongFilter profilId;

    public ProfilConfigCriteria() {}

    public ProfilConfigCriteria(ProfilConfigCriteria other) {
        this.nbrMaxOperation = other.nbrMaxOperation == null ? null : other.nbrMaxOperation.copy();
        this.montantMaxCumule = other.montantMaxCumule == null ? null : other.montantMaxCumule.copy();
        this.montantMaxParOperation = other.montantMaxParOperation == null ? null : other.montantMaxParOperation.copy();
        this.typeOperationId = other.typeOperationId == null ? null : other.typeOperationId.copy();
        this.profilId = other.profilId == null ? null : other.profilId.copy();
    }

    @Override
    public ProfilConfigCriteria copy() {
        return new ProfilConfigCriteria(this);
    }

    public LongFilter getNbrMaxOperation() {
        return nbrMaxOperation;
    }

    public void setNbrMaxOperation(LongFilter nbrMaxOperation) {
        this.nbrMaxOperation = nbrMaxOperation;
    }

    public LongFilter getMontantMaxCumule() {
        return montantMaxCumule;
    }

    public void setMontantMaxCumule(LongFilter montantMaxCumule) {
        this.montantMaxCumule = montantMaxCumule;
    }

    public LongFilter getMontantMaxParOperation() {
        return montantMaxParOperation;
    }

    public void setMontantMaxParOperation(LongFilter montantMaxParOperation) {
        this.montantMaxParOperation = montantMaxParOperation;
    }

    public LongFilter getTypeOperationId() {
        return typeOperationId;
    }

    public void setTypeOperationId(LongFilter typeOperationId) {
        this.typeOperationId = typeOperationId;
    }

    public LongFilter getProfilId() {
        return profilId;
    }

    public void setProfilId(LongFilter profilId) {
        this.profilId = profilId;
    }
}

