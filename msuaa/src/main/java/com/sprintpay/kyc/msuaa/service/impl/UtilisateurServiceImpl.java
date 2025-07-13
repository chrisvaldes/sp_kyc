package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.repository.UtilisateurRepository;
import com.sprintpay.kyc.msuaa.service.UtilisateurService;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import com.sprintpay.kyc.msuaa.service.mapper.UtilisateurMapper;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class UtilisateurServiceImpl  implements UtilisateurService {

    private final UtilisateurRepository repository;
    private final UtilisateurMapper mapper;
    private final PasswordEncoder passwordEncoder;




    @Override
    public UtilisateurDTO modifierUtilisateur(Long id, UtilisateurDTO dto) {
        Utilisateur existing = repository.findById(id.intValue())
                .orElseThrow(() -> new EntityNotFoundException("Utilisateur non trouvé : " + id));

        // Mettre à jour uniquement les champs autorisés
        existing.setNom(dto.getNom());
        existing.setPrenom(dto.getPrenom());
        existing.setDateDeNaissance(dto.getDateDeNaissance());
        existing.setTelephone(dto.getTelephone());
        existing.setAdresse(dto.getAdresse());
        existing.setRole(dto.getRole());
        existing.setMotDePasse(passwordEncoder.encode(dto.getMotDePasse()));

        Utilisateur updated = repository.save(existing);
        return mapper.apply(updated);
    }

    @Override
    public void desactiverUtilisateur(Integer id) {
        Utilisateur utilisateur = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Utilisateur non trouvé avec l'ID : " + id));

        utilisateur.setIsActive(false);
        repository.save(utilisateur);
    }

}
