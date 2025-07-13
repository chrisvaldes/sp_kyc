package com.sprintpay.kyc.mstransaction.service;

import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;

import com.sprintpay.kyc.mstransaction.model.Enumeration.Duree;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionStatsDTO;

public interface TransactionService {

    // Créer une transaction à partir d'un DTO
    TransactionDTO creerTransaction(TransactionDTO transactionDTO);

    // Retourne la liste de toutes les transactions
    List<TransactionDTO> listeTransactions();

    // Détail d'une transaction
    TransactionDTO detailTransaction(Long id);
 
    // Le téléchargement d'un fichier, 
    ResponseEntity<Resource> telechargerTransaction(Long id); // ou télécharge une liste

    TransactionStatsDTO getStats(Long expediteur, Long typeTransaction, Duree duree);
    
    // GESTION DES RAPPORTS CLIENTS SUSPECTS

    List<TransactionCumulDTO> loadClientsWithHighAmount(Long montant);

    List<TransactionCumulDTO> loadClientsWithManyReceivers(Long nombre); 
    
    List<TransactionCumulDTO> loadClientsWithManySenders(Long nombre);

    List<TransactionCumulDTO> loadClientsWithHighCumulativeAmount(Long montant);

    List<TransactionDTO> getTransactionByNumeroCNI(Long numeroCni);



    

}
