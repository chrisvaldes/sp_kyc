package com.sprintpay.kyc.msconfig.service.query;


import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Devise_;
import com.sprintpay.kyc.msconfig.repository.DeviseRepository;
import com.sprintpay.kyc.msconfig.service.criteria.DeviseCriteria;
import com.sprintpay.kyc.msconfig.service.dto.DeviseDTO;
import com.sprintpay.kyc.msconfig.service.mapper.DeviseMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;
import org.springframework.data.domain.Pageable;

import org.springframework.data.jpa.repository.JpaSpecificationExecutor;



@Service
@Transactional(readOnly = true)
public class DeviseQueryService extends QueryService<Devise> {

    private final DeviseRepository deviseRepository;
    private final DeviseMapper deviseMapper;

    public DeviseQueryService(DeviseRepository deviseRepository, DeviseMapper deviseMapper) {
        this.deviseRepository = deviseRepository;
        this.deviseMapper = deviseMapper;
    }

    public Page<DeviseDTO> findByCriteria(DeviseCriteria criteria, Pageable pageable) {
        Specification<Devise> specification = createSpecification(criteria) ;
        return deviseRepository.findAll(specification, pageable)
                .map(deviseMapper::apply);

    }


    public  long countByCriteria(DeviseCriteria criteria){
        final Specification<Devise> specification=createSpecification(criteria);
        return deviseRepository.count(specification);
    }

    private Specification<Devise> createSpecification(DeviseCriteria criteria)
    {
        Specification<Devise> specification=Specification.where(null);
        if (criteria!=null)
        {
            if (criteria.getNom()!=null)
            {
                specification=specification.and(buildStringSpecification(criteria.getNom(), Devise_.nom)).or(buildStringSpecification(criteria.getNom(),Devise_.code));
            }
            if (criteria.getCode()!=null)
            {
                specification=specification.and(buildStringSpecification(criteria.getCode(), Devise_.code));
            }

        }

        return specification;
    }
}
