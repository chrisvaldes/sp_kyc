package com.sprintpay.kyc.msclient.service.criteria;

import com.sprintpay.kyc.msclient.model.Enumeration.Statut;
import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.Filter;
import tech.jhipster.service.filter.StringFilter;
import tech.jhipster.service.filter.BooleanFilter;

import java.io.Serializable;

@ParameterObject
public class ClientCriteria implements Serializable, Criteria {

    public static class StatutFilter extends Filter<Statut> {
        public StatutFilter() {}

        public StatutFilter(StatutFilter filter) {
            super(filter);
        }

        @Override
        public StatutFilter copy() {
            return new StatutFilter(this);
        }
    }

    private StringFilter nom;
    private StringFilter prenom;
    private StringFilter telephone;
    private StringFilter ville;
    private StringFilter numeroCni;
    private StatutFilter statut;

    public ClientCriteria() {}

    public ClientCriteria(ClientCriteria other) {
        this.nom = other.nom == null ? null : other.nom.copy();
        this.prenom = other.prenom == null ? null : other.prenom.copy();
        this.telephone = other.telephone == null ? null : other.telephone.copy();
        this.ville = other.ville == null ? null : other.ville.copy();
        this.numeroCni = other.numeroCni == null ? null : other.numeroCni.copy();
        this.statut = other.statut == null ? null : other.statut.copy();
    }

    @Override
    public Criteria copy() {
        return new ClientCriteria(this);
    }

    public StringFilter getNom() { return nom; }
    public void setNom(StringFilter nom) { this.nom = nom; }

    public StringFilter getPrenom() { return prenom; }
    public void setPrenom(StringFilter prenom) { this.prenom = prenom; }

    public StringFilter getTelephone() { return telephone; }
    public void setTelephone(StringFilter telephone) { this.telephone = telephone; }

    public StringFilter getVille() { return ville; }
    public void setVille(StringFilter ville) { this.ville = ville; }

    public StringFilter getNumeroCni() { return numeroCni; }
    public void setNumeroCni(StringFilter numeroCni) { this.numeroCni = numeroCni; }

    public StatutFilter getStatut() { return statut; }
    public void setStatut(StatutFilter statut) { this.statut = statut; }
}
