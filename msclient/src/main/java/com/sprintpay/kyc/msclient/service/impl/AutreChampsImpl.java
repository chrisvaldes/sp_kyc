package com.sprintpay.kyc.msclient.service.impl;

import com.sprintpay.kyc.msclient.model.AutreChamps;
import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.repository.AutreChampsRepository;
import com.sprintpay.kyc.msclient.repository.ClientRepository;
import com.sprintpay.kyc.msclient.service.AutreChampsService;
import com.sprintpay.kyc.msclient.service.dto.AutreChampsDTO;
import com.sprintpay.kyc.msclient.service.mapper.AutreChampsMapper;
import com.sprintpay.kyc.msclient.web.error.AutreChampsException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AutreChampsImpl implements AutreChampsService {


    private final AutreChampsRepository repository;
    private final AutreChampsMapper autreChampsMapper;


    @Override
    public AutreChampsDTO creerautreChamps(AutreChampsDTO autreChampsdto) {
        if (autreChampsdto.getNom() == null || autreChampsdto.getNom().isBlank()) {
            throw new RuntimeException("Le nom du champ ne peut pas être vide.");
        }

        boolean existe = repository.findAll().stream()
                .anyMatch(ch -> ch.getNom().equalsIgnoreCase(autreChampsdto.getNom()));

        if (existe) {
            throw new AutreChampsException("Un champ avec le nom '" + autreChampsdto.getNom() + "' existe déjà.");
        }

        AutreChamps autreChamps = autreChampsMapper.mapToEntity(autreChampsdto);
        autreChamps.setId(null);

        AutreChamps saved = repository.save(autreChamps);
        return autreChampsMapper.apply(saved);
    }


    @Override
    public void supprimerautreChamps(Long id) {
        if (!repository.existsById(id)) {
            throw new AutreChampsException("Champ introuvable avec l'identifiant : " + id);
        }
        repository.deleteById(id);
    }

    @Override
    public List<AutreChampsDTO> listerautreChamps() {
        List<AutreChamps> list = repository.findAll();
        return list.stream()
                .map(autreChampsMapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public AutreChampsDTO modifierautreChamps(Long id, AutreChampsDTO autreChampsdto) {
        AutreChamps autreChamps = repository.findById(id)
                .orElseThrow(() -> new AutreChampsException("Champ introuvable avec l'identifiant : " + id));

        autreChamps.setNom(autreChampsdto.getNom());
        autreChamps.setValeur(autreChampsdto.getValeur());

        if (autreChampsdto.getClient() != null) {
            Client client = new Client();
            client.setId(autreChampsdto.getClient().getId());
            autreChamps.setClient(client);
        }

        AutreChamps updated = repository.save(autreChamps);
        return autreChampsMapper.apply(updated);
    }

    @Override
    public AutreChampsDTO afficherautreChamps(Long id) {
        Optional<AutreChamps> autreChamps = repository.findById(id);
        if (!autreChamps.isPresent()) {
            throw new AutreChampsException("Champ introuvable avec l'identifiant : " + id);}
            return autreChampsMapper.apply(autreChamps.get());
        }

    };



