package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.Devise;
import com.sprintpay.kyc.msconfig.model.Groupe;
import com.sprintpay.kyc.msconfig.model.Pays;
import com.sprintpay.kyc.msconfig.repository.DeviseRepository;
import com.sprintpay.kyc.msconfig.repository.GroupeRepository;
import com.sprintpay.kyc.msconfig.repository.PaysRepository;
import com.sprintpay.kyc.msconfig.service.PaysService;
import com.sprintpay.kyc.msconfig.service.dto.PaysDTO;
import com.sprintpay.kyc.msconfig.service.mapper.PaysMapper;
import com.sprintpay.kyc.msconfig.web.error.PaysException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaysServiceImpl implements PaysService {

    private final PaysRepository paysRepository;
    private final DeviseRepository deviseRepository;
    private final GroupeRepository groupeRepository;
    private final PaysMapper paysMapper;

        @Override
        public PaysDTO creerPays(PaysDTO paysDTO) {
            if (paysRepository.existsPaysByNom(paysDTO.getNom())) {
                throw new RuntimeException("Un pays avec ce nom existe déjà");
            }
            Devise devise = deviseRepository.findById(paysDTO.getDevise().getId())
                    .orElseThrow(() -> new RuntimeException("Devise n'existe pas"));

            Groupe groupe = groupeRepository.findById(paysDTO.getGroupe().getId())
                    .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

            Pays pays = new Pays();
            pays.setNom(paysDTO.getNom());
            pays.setDevise(devise);
            pays.setGroupe(groupe);

            Pays savedPays = paysRepository.save(pays);
            return paysMapper.apply(savedPays);
        }

    @Override
    public void supprimerPays(long id) {
        if (!paysRepository.existsById(id)) {
            throw new PaysException(id);
        }

        Pays pays = paysRepository.findById(id)
                .orElseThrow(() -> new PaysException(id));

        paysRepository.deleteById(id);
    }

    @Override
    public List<PaysDTO> listerPays() {
        List<Pays> paysList = paysRepository.findAll();
        return paysList.stream()
                .map(paysMapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public PaysDTO modifierPays(Long id, PaysDTO paysDTO) {
        Pays paysExist = paysRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pays avec ID " + id + " introuvable"));

        Devise devise = deviseRepository.findById(paysDTO.getDevise().getId())
                .orElseThrow(() -> new RuntimeException("Devise non trouvée"));

        Groupe groupe = groupeRepository.findById(paysDTO.getGroupe().getId())
                .orElseThrow(() -> new RuntimeException("Groupe non trouvé"));

        paysExist.setNom(paysDTO.getNom());
        paysExist.setDevise(devise);
        paysExist.setGroupe(groupe);

        Pays updatedPays = paysRepository.save(paysExist);
        return paysMapper.apply(updatedPays);
    }

    @Override
    public PaysDTO afficherPays(long id) {
        Optional<Pays> pays = paysRepository.findById(id);
        if (!pays.isPresent()) {
            throw new PaysException(id);}
            return paysMapper.apply(pays.get());
        }


}
