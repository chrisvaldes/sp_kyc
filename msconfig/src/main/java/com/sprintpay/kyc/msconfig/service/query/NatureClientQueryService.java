package com.sprintpay.kyc.msconfig.service.query;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.NatureClient_;
import com.sprintpay.kyc.msconfig.model.Profil_;
import com.sprintpay.kyc.msconfig.repository.NatureClientRepository;
import com.sprintpay.kyc.msconfig.service.criteria.NatureClientCriteria;
import com.sprintpay.kyc.msconfig.service.dto.NatureClientDTO;
import com.sprintpay.kyc.msconfig.service.mapper.NatureClientMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class NatureClientQueryService extends QueryService<NatureClient> {

    private final NatureClientRepository natureClientRepository;
    private final NatureClientMapper natureClientMapper;

    public NatureClientQueryService(NatureClientRepository repository, NatureClientMapper mapper) {
        this.natureClientRepository = repository;
        this.natureClientMapper = mapper;
    }

    public Page<NatureClientDTO> findByCriteria(NatureClientCriteria criteria, Pageable pageable) {
        Specification<NatureClient> specification = createSpecification(criteria);
        return natureClientRepository.findAll(specification, pageable)
                .map(natureClientMapper::apply);
    }

    public long countByCriteria(NatureClientCriteria criteria) {
        Specification<NatureClient> specification = createSpecification(criteria);
        return natureClientRepository.count(specification);
    }

    private Specification<NatureClient> createSpecification(NatureClientCriteria criteria) {
        Specification<NatureClient> specification = Specification.where(null);
        if (criteria != null) {
            if (criteria.getNom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getNom(), NatureClient_.nom));
            }
//            if (criteria.getServiceId() != null) {
//                specification = specification.and(buildSpecification(criteria.getServiceId(), NatureClient_.serviceId));
//            }
//            if (criteria.getProfilId() != null) {
//                specification = specification.and(buildSpecification(criteria.getProfilId(), root -> root.join(NatureClient_.profil).get(Profil_.id)));
//            }
        }
        return specification;
    }
}

