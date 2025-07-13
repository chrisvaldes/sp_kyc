package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Service;
import com.sprintpay.kyc.msuaa.repository.ApplicationRepository;
import com.sprintpay.kyc.msuaa.repository.ServiceRepository;
import com.sprintpay.kyc.msuaa.service.dto.ServiceDTO;
import com.sprintpay.kyc.msuaa.service.mapper.ServiceMapper;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;
@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class ServiceImpl implements com.sprintpay.kyc.msuaa.service.Service {
    private final ServiceRepository repository;
    private final ServiceMapper mapper;
    private final ApplicationRepository applicationRepository ;

    @Override
    public ServiceDTO creer(ServiceDTO dto) {
        Service service=new Service();
        service.setNom(dto.getNom());
        service.setJeton(dto.getJeton());
        if (!applicationRepository.existsById(dto.getApplication().getId()))
            throw new RuntimeException("L'application n'existe pas");
        service.setApplication(applicationRepository.findById(dto.getApplication().getId()).get());

        Service saved = repository.save(service);
        return mapper.apply(saved);
    }

    @Override
    public ServiceDTO recupererServiceParId(Integer id) {
        Service entity = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Service non trouvé : " + id));
        return mapper.apply(entity);
    }

    @Override
    public List<ServiceDTO> listerService() {
        return repository.findAll().stream()
                .map(mapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public ServiceDTO modifierService(Integer id, ServiceDTO dto) {
        Service existing = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Service non trouvé : " + id));
        existing.setNom(dto.getNom());
        existing.setJeton(dto.getJeton());
        // Mettre à jour la liaison application si besoin
        existing.setApplication(mapper.mapToEntity(dto).getApplication());
        Service updated = repository.save(existing);
        return mapper.apply(updated);
    }

    @Override
    public void supprimerService(Integer id) {
        if (!repository.existsById(id)) {
            throw new EntityNotFoundException("Service non trouvé : " + id);
        }
        repository.deleteById(id);
    }
}
