// package com.sprintpay.kyc.mstransaction.service.criteria;

// import org.springdoc.core.annotations.ParameterObject;
// import tech.jhipster.service.Criteria;
// import tech.jhipster.service.filter.Filter;
// import tech.jhipster.service.filter.LongFilter;
// import tech.jhipster.service.filter.StringFilter;
// import java.io.Serializable;
// import java.time.LocalDateTime;


// @ParameterObject
// public class TransactionCriteria implements Serializable, Criteria {

//     private StringFilter nom;

//     private StringFilter prenom;

//     private StringFilter date;

//     private LongFilter typeTransaction;

//     public static class DateFilter extends Filter<LocalDateTime> {
//         public DateFilter (){

//         }
//         public DateFilter (TransactionCriteria.DateFilter filter ){
//             super(filter);

//         }
//         @Override
//        public TransactionCriteria.DateFilter copy()
//         {
//             return  new DateFilter(this);
//         }



//     }
    
//     public TransactionCriteria(TransactionCriteria other){

//              this.nom=other.nom==null? null : other.nom.copy();
//              this.date=other.date==null? null : other.date.copy();
//              this.typeTransaction=other.typeTransaction==null? null : other.typeTransaction.copy();
//              this.prenom=other.prenom==null? null : other.prenom.copy();
//     }

//     @Override
//     public Criteria copy() {
//         return null;
//     }
//     public TransactionCriteria ()
//     {

//     }

//     public StringFilter getNom() {
//         return nom;
//     }

//     public void setNom(StringFilter nom) {
//         this.nom = nom;
//     }

//     public StringFilter getPrenom() {
//         return prenom;
//     }

//     public void setPrenom(StringFilter prenom) {
//         this.prenom = prenom;
//     }

//     public StringFilter getDate() {
//         return date;
//     }

//     public void setDate(StringFilter date) {
//         this.date = date;
//     }

//     public LongFilter getTypeTransaction() {
//         return typeTransaction;
//     }

//     public void setTransaction(LongFilter typeTransaction) {
//         this.typeTransaction = typeTransaction;
//     }

 
 
// }
