package com.sprintpay.kyc.msuaa.service.query;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.model.Utilisateur_;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import com.sprintpay.kyc.msuaa.service.criteria.UserCriteria;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import com.sprintpay.kyc.msuaa.service.mapper.UtilisateurMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class UserQueryService extends QueryService<Utilisateur> {

    private final UtilisateurRepository utilisateurRepository;
    private final UtilisateurMapper utilisateurMapper;

    public UserQueryService(UtilisateurRepository utilisateurRepository, UtilisateurMapper utilisateurMapper) {
        this.utilisateurRepository = utilisateurRepository;
        this.utilisateurMapper = utilisateurMapper;


    }
    public Page<UtilisateurDTO> findByCritria(UserCriteria criteria, Pageable pageable) {
        Specification<Utilisateur> specification = createSpecification(criteria)
                .and((root, query, cb) -> cb.isTrue(root.get("isActive"))); // <-- ajoute le filtre isActive = true

        return utilisateurRepository.findAll(specification, pageable)
                .map(utilisateurMapper); // utilisateurMapper doit être une Function<Utilisateur, UtilisateurDTO>
    }


    public  long countByCriteria(UserCriteria criteria){
        final Specification<Utilisateur> specification=createSpecification(criteria);
        return utilisateurRepository.count(specification);
    }

    private Specification<Utilisateur> createSpecification(UserCriteria criteria)
    {
        Specification<Utilisateur> specification=Specification.where(null);
        if (criteria!=null)
        {
            if (criteria.getNom()!=null)
            {
                specification=specification.and(buildStringSpecification(criteria.getNom(), Utilisateur_.nom)).or(buildStringSpecification(criteria.getNom(),Utilisateur_.prenom));
            }
            if (criteria.getPrenom()!=null)
            {
                specification=specification.and(buildStringSpecification(criteria.getPrenom(), Utilisateur_.prenom));
            }
            if (criteria.getRole()!=null)
            {
                specification=specification.and(buildSpecification(criteria.getRole(), Utilisateur_.role));
            }
        }

        return specification;
    }




}
