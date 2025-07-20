package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Application;
import com.sprintpay.kyc.msuaa.repository.ApplicationRepository;
import com.sprintpay.kyc.msuaa.service.ApplicationService;
import com.sprintpay.kyc.msuaa.service.dto.ApplicationDTO;
import com.sprintpay.kyc.msuaa.service.mapper.ApplicationMapper;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {
    private final ApplicationRepository repository;
    private final ApplicationMapper mapper;

    @Override
    public ApplicationDTO creer(ApplicationDTO dto) {

        Application application=new Application();
        application.setNom(dto.getNom());
        application.setClePrivee(dto.getClePrivee());
        application.setPublicKey(dto.getPublicKey());
        Application saved = repository.save(application);
        return mapper.apply(saved);
    }

    @Override
    public ApplicationDTO recupererApplicationParId(Long id) {
        Application app = repository.findById(id.intValue())
                .orElseThrow(() -> new EntityNotFoundException("Application non trouvée : " + id));
        return mapper.apply(app);
    }

    @Override
    public List<ApplicationDTO> listerApplication() {
        return repository.findAll().stream()
                .map(mapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public ApplicationDTO modifierApplication(Long id, ApplicationDTO dto) {
        Application existing = repository.findById(id.intValue())
                .orElseThrow(() -> new EntityNotFoundException("Application non trouvée : " + id));
        existing.setNom(dto.getNom());
        existing.setClePrivee(dto.getClePrivee());
        existing.setPublicKey(dto.getPublicKey());
        Application updated = repository.save(existing);
        return mapper.apply(updated);
    }

    @Override
    public void supprimer(Long id) {
        if (!repository.existsById(id.intValue())) {
            throw new EntityNotFoundException("Application non trouvée : " + id);
        }
        repository.deleteById(id.intValue());
    }

}
