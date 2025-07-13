// package com.sprintpay.kyc.mstransaction.service.query;

// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import com.sprintpay.kyc.mstransaction.model.Transaction;
// import com.sprintpay.kyc.mstransaction.model.Transaction_;
// import com.sprintpay.kyc.mstransaction.repository.TransactionRepository;
// import com.sprintpay.kyc.mstransaction.service.criteria.TransactionCriteria;
// import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;
// import com.sprintpay.kyc.mstransaction.service.mapper.TransactionMapper;
// import org.springframework.data.domain.Pageable;

// import org.springframework.data.domain.Page;
// import org.springframework.data.jpa.domain.Specification;

// import tech.jhipster.service.QueryService;

// @Service
// @Transactional(readOnly = true)
// public class TransactionQueryService  extends QueryService<Transaction> {

//     private final TransactionRepository transactionRepository;
//     private final TransactionMapper transactionMapper;

//     public TransactionQueryService(TransactionRepository transactionRepository, TransactionMapper transactionMapper) {
//         this.transactionRepository = transactionRepository;
//         this.transactionMapper = transactionMapper;
 


//     }
//     public Page<TransactionDTO> findByCritria(TransactionCriteria criteria, Pageable pageable) {
//         Specification<Transaction> specification = createSpecification(criteria)
//                 .and((root, query, cb) -> cb.isTrue(root.get("isActive"))); // <-- ajoute le filtre isActive = true

//         return transactionRepository.findAll(specification, pageable)
//                 .map(transactionMapper); // utilisateurMapper doit être une Function<Utilisateur, UtilisateurDTO>
//     }


//     public  long countByCriteria(TransactionCriteria criteria){
//         final Specification<Transaction> specification=createSpecification(criteria);
//         return transactionRepository.count(specification);
//     }

//     private Specification<Transaction> createSpecification(TransactionCriteria criteria)
//     {
//         Specification<Transaction> specification=Specification.where(null);
//         if (criteria!=null)
//         {
//             if (criteria.getNom()!=null)
//             {
//                 specification=specification.and(buildStringSpecification(criteria.getNom(), Transaction_.)).or(buildStringSpecification(criteria.getNom(),Utilisateur_.prenom));
//             }
//             // if (criteria.getPrenom()!=null)
//             // {
//             //     specification=specification.and(buildStringSpecification(criteria.getPrenom(), Transaction_.expediteur));
//             // } 
//             // if (criteria.getDate()!=null)
//             // {
//             //     specification=specification.and(buildStringSpecification(criteria.getDate(), Transaction_.dateTransaction));
//             // } 
//             // if (criteria.getTypeTransaction()!=null)
//             // {
//             //     specification=specification.and(buildStringSpecification(criteria.getTypeTransaction(), Transaction_.typeTransaction));
//             // } 
//         }

//         return specification;
//     }


// }