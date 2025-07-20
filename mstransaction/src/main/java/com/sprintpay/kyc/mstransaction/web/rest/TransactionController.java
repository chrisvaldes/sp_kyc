package com.sprintpay.kyc.mstransaction.web.rest;

import org.springframework.web.bind.annotation.RestController;

import com.sprintpay.kyc.mstransaction.exceptions.TransactionException;
import com.sprintpay.kyc.mstransaction.model.Transaction;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Duree;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Statut;
import com.sprintpay.kyc.mstransaction.repository.TransactionRepository;
import com.sprintpay.kyc.mstransaction.service.dto.ClientDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ProfilDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionRequestDTO;
import com.sprintpay.kyc.mstransaction.service.impl.TransactionImpl;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceProfil;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceProfilConfig;

import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("api/transaction")
public class TransactionController {

    private final TransactionImpl transactionImpl;

    private FeignServiceProfilConfig feignServiceProfilConfig;
    private FeignServiceProfil feignServiceProfil;

    public TransactionController(TransactionImpl transactionImpl, FeignServiceProfil feignServiceProfil,
            FeignServiceProfilConfig feignServiceProfilConfig) {
        this.transactionImpl = transactionImpl;
        this.feignServiceProfil = feignServiceProfil;
        this.feignServiceProfilConfig = feignServiceProfilConfig;
    }

    @GetMapping
    public ResponseEntity<List<TransactionDTO>> getAllTransactionsWithClients() {
        return ResponseEntity.ok(transactionImpl.listeTransactions());
    }

    @PostMapping
    public ResponseEntity<?> nouvelleTransaction(@RequestBody TransactionRequestDTO requestDTO) {
        try {
            TransactionDTO created = transactionImpl.validerEtCreerTransaction(requestDTO);
            return ResponseEntity.ok(created);
        } catch (TransactionException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // Controller
    @GetMapping("/clientProfilConfig/{numeroCni}")
    public ResponseEntity<ProfilConfigDTO> getClientProfilConfig(@PathVariable Long numeroCni) {
        System.out.println("numero de cni : "+ numeroCni);
        try {
            System.out.println("numero de cni 1 : "+ numeroCni);

            ProfilConfigDTO profilConfig = transactionImpl.getClientProfilConfig(numeroCni);
            return ResponseEntity.ok(profilConfig);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build(); // ou autre code selon le besoin
        }
    }


    @GetMapping("/{idProfil}/profil")
    public ProfilDTO afficherProfil(@PathVariable Long idProfil) {
        return feignServiceProfil.afficher(idProfil);
    }

    // PENSER A ALLER DANS LE FEIGN ET EFFECTUER LA REQUETE.

    @GetMapping("/{profilId}/{natureClientId}/conformite")
    public ProfilConfigDTO profilConformite(@PathVariable Long profilId, @PathVariable Long natureClientId) {

        ProfilConfigDTO profilConfigDTO = feignServiceProfilConfig.profilConformite(profilId, natureClientId);

        return profilConfigDTO == null ? null : profilConfigDTO;
    }

    // GESTION DES RAPPORTS CLIENTS SUSPECTS

    @GetMapping("/montantSup/{montant}")
    public ResponseEntity<List<TransactionCumulDTO>> loadClientsWithHighAmount(@PathVariable Long montant) {
        return ResponseEntity.ok(this.transactionImpl.loadClientsWithHighAmount(montant));
    }

    @GetMapping("/nbrDestinataire/{nombre}")
    public ResponseEntity<List<TransactionCumulDTO>> getTransactionsByExpediteursHavingMoreThanXDestinateurs(
            @PathVariable Long nombre) {
                System.out.println("*****************00");
                System.out.println("*****************00");
                System.out.println("*****************00");
        return ResponseEntity.ok(transactionImpl.loadClientsWithManyReceivers(nombre));
    }

    @GetMapping("/nbrExpediteur/{nombre}")
    public ResponseEntity<List<TransactionCumulDTO>> getTransactionsByDestinatairesHavingMoreThanXExpediteurs(
            @PathVariable Long nombre) {
        return ResponseEntity.ok(transactionImpl.loadClientsWithManySenders(nombre));

    }

    @GetMapping("/montantCum/{montant}")
    public ResponseEntity<List<TransactionCumulDTO>> loadClientsWithHighCumulativeAmount(@PathVariable Long montant) { 
        return ResponseEntity.ok(transactionImpl.loadClientsWithHighCumulativeAmount(montant));

    }

    @GetMapping("/numeroCni/{numeroCNI}")
    public ResponseEntity<List<TransactionDTO>> getTransactionByNumeroCNI(@PathVariable Long numeroCNI) { 
        System.out.println("taille : "+ transactionImpl.getTransactionByNumeroCNI(numeroCNI).size());
        System.out.println("numero : "+ numeroCNI);
        return ResponseEntity.ok(transactionImpl.getTransactionByNumeroCNI(numeroCNI));

    }

}
