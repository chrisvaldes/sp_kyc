package com.sprintpay.kyc.msconfig.service.query;

import com.sprintpay.kyc.msconfig.model.Profil;
import com.sprintpay.kyc.msconfig.model.Profil_;
import com.sprintpay.kyc.msconfig.repository.ProfilRepository;
import com.sprintpay.kyc.msconfig.service.criteria.ProfilCriteria;
import com.sprintpay.kyc.msconfig.service.dto.ProfilDTO;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class ProfilQueryService extends QueryService<Profil> {

    private final ProfilRepository profilRepository;
    private final ProfilMapper profilMapper;

    public ProfilQueryService(ProfilRepository profilRepository, ProfilMapper profilMapper) {
        this.profilRepository = profilRepository;
        this.profilMapper = profilMapper;
    }

    public Page<ProfilDTO> findByCriteria(ProfilCriteria criteria, Pageable pageable) {
        Specification<Profil> specification = createSpecification(criteria);
        return profilRepository.findAll(specification, pageable).map(profilMapper::apply);
    }

    public long countByCriteria(ProfilCriteria criteria) {
        Specification<Profil> specification = createSpecification(criteria);
        return profilRepository.count(specification);
    }

    private Specification<Profil> createSpecification(ProfilCriteria criteria) {
        Specification<Profil> specification = Specification.where(null);
        if (criteria != null) {
            if (criteria.getNom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getNom(), Profil_.nom));
            }
            if (criteria.getNiveau() != null) {
                specification = specification.and(buildSpecification(criteria.getNiveau(), Profil_.niveau));
            }
        }
        return specification;
    }
}

