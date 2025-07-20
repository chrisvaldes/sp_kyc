package com.sprintpay.kyc.mstransaction.web.rest;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sprintpay.kyc.mstransaction.model.Alerte;
import com.sprintpay.kyc.mstransaction.repository.AlerteRepository;

@RestController
@RequestMapping("api/alerte")
public class AlerteController {

    @Autowired
    private AlerteRepository alerteRepository;

    @GetMapping
    public ResponseEntity<List<Alerte>> listeAlertes() {
        return ResponseEntity.ok(alerteRepository.findAll());
    }

    @GetMapping("/non-lues/count")
    public long getNombreAlertesNonLues() {
        return alerteRepository.countByLueFalse();
    }

    @PostMapping("/marquer-comme-lues")
    public void marquerAlertesCommeLues() {
        alerteRepository.marquerToutCommeLu();
    }

    @GetMapping("/alertes")
    public List<Alerte> getToutesAlertes() {
        return alerteRepository.findAll(); // avec tri si tu veux les non lues d'abord
    }

    @PostMapping("/alertes/{id}/lire")
    public ResponseEntity<Void> marquerCommeLue(@PathVariable Long id) {
 
        alerteRepository.marquerCommeLue(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/alertes/lire-tout")
    public ResponseEntity<Void> marquerToutCommeLue() {
        alerteRepository.marquerToutCommeLu();
        return ResponseEntity.ok().build();
    }

}
