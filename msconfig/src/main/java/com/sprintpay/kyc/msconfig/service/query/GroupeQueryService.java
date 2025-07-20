package com.sprintpay.kyc.msconfig.service.query;

import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.Groupe_;
import com.sprintpay.kyc.msconfig.repository.GroupeRepository;
import com.sprintpay.kyc.msconfig.service.criteria.GroupeCriteria;
import com.sprintpay.kyc.msconfig.service.dto.GroupeDTO;
import com.sprintpay.kyc.msconfig.service.mapper.GroupeMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class GroupeQueryService extends QueryService<Groupe> {

    private final GroupeRepository groupeRepository;
    private final GroupeMapper groupeMapper;

    public GroupeQueryService(GroupeRepository groupeRepository, GroupeMapper groupeMapper) {
        this.groupeRepository = groupeRepository;
        this.groupeMapper = groupeMapper;
    }

    public Page<GroupeDTO> findByCriteria(GroupeCriteria criteria, Pageable pageable) {
        Specification<Groupe> specification = createSpecification(criteria);
        return groupeRepository.findAll(specification, pageable).map(groupeMapper::apply);
    }

    public long countByCriteria(GroupeCriteria criteria) {
        Specification<Groupe> specification = createSpecification(criteria);
        return groupeRepository.count(specification);
    }

    private Specification<Groupe> createSpecification(GroupeCriteria criteria) {
        Specification<Groupe> specification = Specification.where(null);
        if (criteria != null) {
            if (criteria.getNom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getNom(), Groupe_.nom));
            }
        }
        return specification;
    }
}

