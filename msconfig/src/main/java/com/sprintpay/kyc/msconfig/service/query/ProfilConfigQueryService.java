package com.sprintpay.kyc.msconfig.service.query;

import com.sprintpay.kyc.msconfig.model.*;
import com.sprintpay.kyc.msconfig.repository.ProfilConfigRepository;
import com.sprintpay.kyc.msconfig.service.criteria.ProfilConfigCriteria;
import com.sprintpay.kyc.msconfig.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.msconfig.service.mapper.ProfilConfigMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class ProfilConfigQueryService extends QueryService<ProfilConfig> {

    private final ProfilConfigRepository profilConfigRepository;
    private final ProfilConfigMapper profilConfigMapper;

    public ProfilConfigQueryService(ProfilConfigRepository repository, ProfilConfigMapper mapper) {
        this.profilConfigRepository = repository;
        this.profilConfigMapper = mapper;
    }

    public Page<ProfilConfigDTO> findByCriteria(ProfilConfigCriteria criteria, Pageable pageable) {
        Specification<ProfilConfig> specification = createSpecification(criteria);
        return profilConfigRepository.findAll(specification, pageable)
                .map(profilConfigMapper::apply);
    }

    public long countByCriteria(ProfilConfigCriteria criteria) {
        Specification<ProfilConfig> specification = createSpecification(criteria);
        return profilConfigRepository.count(specification);
    }

    private Specification<ProfilConfig> createSpecification(ProfilConfigCriteria criteria) {
        Specification<ProfilConfig> specification = Specification.where(null);
        if (criteria != null) {
            if (criteria.getNbrMaxOperation() != null) {
                specification = specification.and(buildSpecification(criteria.getNbrMaxOperation(), ProfilConfig_.nbrMaxOperation));
            }
            if (criteria.getMontantMaxCumule() != null) {
                specification = specification.and(buildSpecification(criteria.getMontantMaxCumule(), ProfilConfig_.montantMaxCumule));
            }
            if (criteria.getMontantMaxParOperation() != null) {
                specification = specification.and(buildSpecification(criteria.getMontantMaxParOperation(), ProfilConfig_.montantMaxParOperation));
            }

            if (criteria.getTypeOperationId() != null) {
                specification = specification.and(buildSpecification(criteria.getTypeOperationId(), ProfilConfig_.typeOperationId));
            }

            if (criteria.getProfilId() != null) {
                specification = specification.and(buildSpecification(criteria.getProfilId(), root -> root.join(ProfilConfig_.profil).get(Profil_.id)));
            }
        }
        return specification;
    }
}

