package com.sprintpay.kyc.msconfig.service.query;

import com.sprintpay.kyc.msconfig.model.Pays;
import com.sprintpay.kyc.msconfig.model.Pays_;
import com.sprintpay.kyc.msconfig.model.Devise_;
import com.sprintpay.kyc.msconfig.model.Groupe_;
import com.sprintpay.kyc.msconfig.repository.PaysRepository;
import com.sprintpay.kyc.msconfig.service.criteria.PaysCriteria;
import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;
import com.sprintpay.kyc.msconfig.service.mapper.PaysMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class PaysQueryService extends QueryService<Pays> {

    private final PaysRepository paysRepository;
    private final PaysMapper paysMapper;

    public PaysQueryService(PaysRepository paysRepository, PaysMapper paysMapper) {
        this.paysRepository = paysRepository;
        this.paysMapper = paysMapper;
    }

    public Page<PaysDTO> findByCriteria(PaysCriteria criteria, Pageable pageable) {
        Specification<Pays> specification = createSpecification(criteria);
        return paysRepository.findAll(specification, pageable).map(paysMapper::apply);
    }

    public long countByCriteria(PaysCriteria criteria) {
        Specification<Pays> specification = createSpecification(criteria);
        return paysRepository.count(specification);
    }

    private Specification<Pays> createSpecification(PaysCriteria criteria) {
        Specification<Pays> specification = Specification.where(null);
        if (criteria != null) {
            if (criteria.getNom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getNom(), Pays_.nom));
            }
            if (criteria.getDeviseId() != null) {
                specification = specification.and(buildSpecification(criteria.getDeviseId(), root -> root.join(Pays_.devise).get(Devise_.id)));
            }
            if (criteria.getGroupeId() != null) {
                specification = specification.and(buildSpecification(criteria.getGroupeId(), root -> root.join(Pays_.groupe).get(Groupe_.id)));
            }
        }
        return specification;
    }
}

