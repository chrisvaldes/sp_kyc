package com.sprintpay.kyc.msuaa.service.criteria;

import com.sprintpay.kyc.msuaa.model.enumeration.Role;
import org.springdoc.core.annotations.ParameterObject;
import tech.jhipster.service.Criteria;
import tech.jhipster.service.filter.Filter;
import tech.jhipster.service.filter.StringFilter;

import java.io.Serializable;



@ParameterObject
public class UserCriteria implements Serializable, Criteria {

    public static class RoleFilter extends Filter<Role> {
        public RoleFilter (){

        }
        public RoleFilter (UserCriteria.RoleFilter filter ){
            super(filter);

        }
        @Override
       public UserCriteria.RoleFilter copy()
        {
            return  new RoleFilter(this);
        }



    }

    private StringFilter nom;

    private StringFilter prenom;
    private RoleFilter role;
    public UserCriteria(UserCriteria other){

             this.nom=other.nom==null? null : other.nom.copy();
             this.prenom=other.prenom==null? null : other.prenom.copy();
            this.role=other.role==null? null : other.role.copy();
    }

    @Override
    public Criteria copy() {
        return null;
    }
    public UserCriteria ()
    {

    }

    public StringFilter getNom() {
        return nom;
    }

    public void setNom(StringFilter nom) {
        this.nom = nom;
    }

    public StringFilter getPrenom() {
        return prenom;
    }

    public void setPrenom(StringFilter prenom) {
        this.prenom = prenom;
    }

    public RoleFilter getRole() {
        return role;
    }

    public void setRole(RoleFilter role) {
        this.role = role;
    }
}
