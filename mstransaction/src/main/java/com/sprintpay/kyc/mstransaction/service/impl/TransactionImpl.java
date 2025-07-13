package com.sprintpay.kyc.mstransaction.service.impl;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import feign.Client;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sprintpay.kyc.mstransaction.model.Transaction;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Duree;
import com.sprintpay.kyc.mstransaction.model.Enumeration.Statut;
import com.sprintpay.kyc.mstransaction.repository.TransactionRepository;
import com.sprintpay.kyc.mstransaction.service.TransactionService;
import com.sprintpay.kyc.mstransaction.service.dto.AlerteDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ClientDTO;
import com.sprintpay.kyc.mstransaction.service.dto.ProfilConfigDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionRequestDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionStatsDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TypeOperationDTO;
import com.sprintpay.kyc.mstransaction.service.mapper.TransactionMapper;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceClient;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceProfilConfig;
import com.sprintpay.kyc.mstransaction.utilFeignClient.FeignServiceUaaService;
import com.sprintpay.kyc.mstransaction.exceptions.TransactionException;

@Service
public class TransactionImpl implements TransactionService {

    private final TransactionRepository transactionRepository;

    private final TransactionMapper transactionMapper;
    private final FeignServiceProfilConfig feignServiceProfilConfig;
    private final TypeOperationImpl typeOperationImpl;
    private final AlerteImpl alerteImpl;
    private String reference;

    private FeignServiceClient feignServiceClient;

    public TransactionImpl(TransactionRepository transactionRepository, TransactionMapper transactionMapper,
            FeignServiceClient feignServiceClient, FeignServiceProfilConfig feignServiceProfilConfig,
            TypeOperationImpl typeOperationImpl, AlerteImpl alerteImpl) {
        this.transactionRepository = transactionRepository;
        this.transactionMapper = transactionMapper;
        this.feignServiceClient = feignServiceClient;
        this.feignServiceProfilConfig = feignServiceProfilConfig;
        this.typeOperationImpl = typeOperationImpl;
        this.alerteImpl = alerteImpl; 
    }

    @Override
    public TransactionDTO detailTransaction(Long id) {

        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(TransactionException::new);

        return transactionMapper.apply(transaction);

    }

    @Override
    public List<TransactionDTO> listeTransactions() {
        List<Transaction> transactions = transactionRepository.findAll();
        List<TransactionDTO> transactionDTOs = new ArrayList<>();
        TypeOperationDTO typeOperationDTO;
        for (Transaction transaction : transactions) {
            TransactionDTO dto = transactionMapper.apply(transaction);

            // Traiter le type de transaction
            Long typeTransactionId = transaction.getTypeTransaction();
            if (typeTransactionId != null) {
                typeOperationDTO = typeOperationImpl.detail(transaction.getTypeTransaction());
                dto.setTypeTransaction(typeOperationDTO);
            } else {
                dto.setTypeTransaction(null);
            }

            // Récupération du client expéditeur par son numéro CNI
            Long expediteurId = transaction.getExpediteur();
            if (expediteurId != null) {
                try {
                    ClientDTO response = feignServiceClient.getClientByNumeroCni(expediteurId);
                    if (response != null) {
                        dto.setClient(response);
                    } else {
                        dto.setClient(null);
                        System.out.println("Client non trouvé ou erreur HTTP pour ID : " + expediteurId);
                    }
                } catch (Exception e) {
                    dto.setClient(null);
                    System.out.println("Erreur lors de la récupération du client avec l’ID : " + expediteurId + " — "
                            + e.getMessage());
                }
            } else {
                dto.setClient(null);
                System.out.println("Aucun ID expéditeur pour cette transaction.");
            }
            transactionDTOs.add(dto);
        }

        return transactionDTOs;
    }

    @Override
    public TransactionDTO creerTransaction(TransactionDTO transactionDTO) {

        // Mapping DTO -> Entity
        Transaction transaction = transactionMapper.mapToTransaction(transactionDTO);

        // Très important : s'assurer que l'entité est nouvelle
        transaction.setId(null);
        transaction.setTypeTransaction(transactionDTO.getTypeTransaction().getId());
        transaction.setDateTransaction(LocalDateTime.now());

        // Utilise la référence passée dans le DTO
        transaction.setReference(transactionDTO.getReference());

        // Validation des champs obligatoires
        if (transactionDTO.getExpediteur() == null || transactionDTO.getDestinateur() == null
                || transactionDTO.getMontantTransaction() == null || transactionDTO.getTypeTransaction() == null) {
            throw new IllegalArgumentException("Certains champs obligatoires sont manquants dans la transaction");
        }

        // Sauvegarde
        Transaction transactionSaved = transactionRepository.save(transaction);

        // Retour DTO
        return transactionMapper.apply(transactionSaved);

    }

    public TransactionDTO validerEtCreerTransaction(TransactionRequestDTO requestDTO) {

        AlerteDTO alerte = new AlerteDTO();

        // appel de la méthode créer reférence pour une transaction.
        this.reference = generateRef();

        TransactionDTO transaction = requestDTO.getTransaction();
        transaction.setReference(this.reference);

        ClientDTO client = requestDTO.getClient();

        // ServiceDTO serviceDTO =
        // feignServiceUaaService.recupererServiceParId(client.getNatureClient().getServiceId());

        if (!client.getNumeroCni().equals(transaction.getExpediteur())) {
            
            alerte.setDate(LocalDateTime.now());
            alerte.setId(null);
            alerte.setReference(this.reference);
            alerte.setRaison("Tentative de réaliser une transaction avec un compte inexistant.");
            alerteImpl.creerAlerte(alerte);
            throw new TransactionException(
                    "Le client avec le N° de CNI " + transaction.getExpediteur() + " n'existe pas!");
        }

        // Vérification statut
        if (client.getStatut() != Statut.Actif) {
            throw new TransactionException("Le client n'est pas actif.");
        }

        // Vérification blacklist
        if (client.getIsblaclist()) {
            this.declencherAlerteEtException(client, this.reference,
                    " cherche à effectuer une transaction mais est blacklisté..");

            throw new TransactionException("Le client est blacklisté.");
        }

        // Vérification solde (CORRECTION IMPORTANTE)
        if (transaction.getMontantTransaction() > client.getSolde()) {
             this.declencherAlerteEtException(client, this.reference,
                    " cherche à effectuer une transaction de " + transaction.getMontantTransaction() + " montant supérieur à son solde.");

            throw new TransactionException("Solde client insuffisant.");
        }

        if (client.getProfil() == null) {
            throw new TransactionException("Ce client ne dispose pas de profile.");
        }

        // Récupération de la config de profil
        ProfilConfigDTO profilConfig = feignServiceProfilConfig.profilConformite(
                client.getProfil().getId(), client.getNatureClient().getId());

        if (profilConfig == null) { 
            throw new TransactionException("Le client ne peut pas effectuer ce type de transaction.");
        }

        if (profilConfig.getMontantMaxParOperation() < transaction.getMontantTransaction()) {
            this.declencherAlerteEtException(client, this.reference,
                    "cherche à effectuer une transaction de " + transaction.getMontantTransaction()
                            + " montant supérieur au profil de conformité de ce profil");

            throw new TransactionException("Montant trop élevé pour ce profil.");
        }

        if (profilConfig.getDuree() == Duree.Journalier &&
                getStats(transaction.getExpediteur(), transaction.getTypeTransaction().getId(), Duree.Journalier)
                        .getCount() > 2) {
            this.declencherAlerteEtException(client, this.reference,
                    " est bloqué(e) car à atteint le plafond de sont profil quotidien.");

            throw new TransactionException("Le client est bloqué(e) car à atteint le plafond de sont profil quotidien..");
        }

        if (profilConfig.getDuree() == Duree.Hebdomadaire &&
                getStats(transaction.getExpediteur(), transaction.getTypeTransaction().getId(), Duree.Hebdomadaire)
                        .getCount() > 3) {
            this.declencherAlerteEtException(client, this.reference,
                    " est bloqué(e) car à atteint le plafond de sont profil hebdomadaire.");

            throw new TransactionException("Le client est bloqué(e) car à atteint le plafond de sont profil hebdomadaire.");
        }

        if (profilConfig.getDuree() == Duree.Semestriel &&
                getStats(transaction.getExpediteur(), transaction.getTypeTransaction().getId(), Duree.Semestriel)
                        .getCount() > 100) {
                            this.declencherAlerteEtException(client, this.reference,
                    " est bloqué(e) car à atteint le plafond de sont semestriel quotidien.");
            throw new TransactionException("Le client est bloqué(e) car à atteint le plafond de sont semestriel quotidien.");
        }

        return creerTransaction(transaction);
    }

    // Service method
    public ProfilConfigDTO getClientProfilConfig(Long numeroCni) {
        System.out.println("cni client numero : "+ numeroCni);
        ClientDTO clientDTO = feignServiceClient.getClientByNumeroCni(numeroCni);

        Long profilId = clientDTO.getProfil().getId();
        Long natureClientId = clientDTO.getNatureClient().getId();
        System.out.println("profil config : "+feignServiceProfilConfig.profilConformite(profilId, natureClientId).getMontantMaxCumule());
        return feignServiceProfilConfig.profilConformite(profilId, natureClientId);
    }


    @Override
    public ResponseEntity<Resource> telechargerTransaction(Long id) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'telechargerTransaction'");
    }

    @Override
    public TransactionStatsDTO getStats(Long expediteur, Long typeTransaction, Duree duree) {
        TransactionStatsDTO transactionStatsDTO = transactionRepository.getTransactionStatsForToday(expediteur,
                typeTransaction);
        System.out.println("********************");
        System.out.println("********************");
        System.out.println("********************");
        System.out.println("******************** sum ; " + transactionStatsDTO.getSum());
        System.out.println("******************** count ; " + transactionStatsDTO.getCount());
        return switch (duree) {
            case Journalier -> transactionRepository.getTransactionStatsForToday(expediteur, typeTransaction);
            case Hebdomadaire -> transactionRepository.getTransactionStatsForWeek(expediteur, typeTransaction);
            // case mensuel -> transactionRepository.getTransactionStatsForMonth(expediteur,
            // typeTransaction);
            case Trimestriel -> transactionRepository.getTransactionStatsForQuarter(expediteur, typeTransaction);
            case Semestriel -> transactionRepository.getTransactionStatsForSemester(expediteur, typeTransaction);
            case Annuel -> transactionRepository.getTransactionStatsForYear(expediteur, typeTransaction);
            default -> throw new IllegalArgumentException("Unexpected value: " + duree);
        };
    }

    private String generateRef() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("ddMMyyyyHHmm");
        String dateHeure = LocalDateTime.now().format(formatter);
        return "#KYC" + dateHeure;
    }

    @Override
    public List<TransactionCumulDTO> loadClientsWithHighAmount(Long montant) {

        try {
            List<TransactionCumulDTO> transactions = transactionRepository.loadClientsWithHighAmount(montant);
            List<TransactionCumulDTO> result = new ArrayList<>();

            for (TransactionCumulDTO cumulDTO : transactions) {
                Transaction transaction = cumulDTO.getTransaction();

                // Mapper Transaction vers TransactionDTO
                TransactionDTO dto = transactionMapper.apply(transaction);
                dto.setMontantTransaction(cumulDTO.getMontantCumul());

                // Charger le type de transaction
                Long typeTransactionId = transaction.getTypeTransaction();
                if (typeTransactionId != null) {
                    TypeOperationDTO typeOperationDTO = typeOperationImpl.detail(typeTransactionId);
                    dto.setTypeTransaction(typeOperationDTO);
                }

                // Charger le client
                Long expediteurId = transaction.getExpediteur();
                if (expediteurId != null) {
                    try {
                        ClientDTO client = feignServiceClient.getClientByNumeroCni(expediteurId);
                        dto.setClient(client);
                    } catch (Exception e) {
                        dto.setClient(null);
                        System.out.println("Erreur client ID : " + expediteurId + " — " + e.getMessage());
                    }
                }

                // Injecter le DTO enrichi dans le champ transactionDto
                cumulDTO.setTransactionDto(dto);

                result.add(cumulDTO);
            }

            return result;

        } catch (Exception e) {
            throw new UnsupportedOperationException("Erreur lors du chargement des transactions cumulées", e);
        }

    }

    @Override
    public List<TransactionCumulDTO> loadClientsWithManyReceivers(Long nombre) {
        System.out.println("nombre à comparer : " + nombre);
        try {
            List<TransactionCumulDTO> transactions = transactionRepository
                    .findExpediteursWithMoreThanNDestinateurs(nombre);
            List<TransactionCumulDTO> result = new ArrayList<>();

            for (TransactionCumulDTO cumulDTO : transactions) {
                Transaction transaction = cumulDTO.getTransaction();

                // Mapper Transaction vers TransactionDTO
                TransactionDTO dto = transactionMapper.apply(transaction);
                dto.setMontantTransaction(cumulDTO.getMontantCumul());

                // Charger le type de transaction
                Long typeTransactionId = transaction.getTypeTransaction();
                if (typeTransactionId != null) {
                    TypeOperationDTO typeOperationDTO = typeOperationImpl.detail(typeTransactionId);
                    dto.setTypeTransaction(typeOperationDTO);
                }

                // Charger le client
                Long expediteurId = transaction.getExpediteur();
                if (expediteurId != null) {
                    try {
                        ClientDTO client = feignServiceClient.getClientByNumeroCni(expediteurId);
                        dto.setClient(client);
                    } catch (Exception e) {
                        dto.setClient(null);
                        System.out.println("Erreur client ID : " + expediteurId + " — " + e.getMessage());
                    }
                }

                // Injecter le DTO enrichi dans le champ transactionDto
                cumulDTO.setTransactionDto(dto);

                result.add(cumulDTO);
            }

            return result;

        } catch (Exception e) {
            throw new UnsupportedOperationException("Erreur lors du chargement des transactions cumulées", e);
        }

    }

    @Override
    public List<TransactionCumulDTO> loadClientsWithManySenders(Long nombre) {
        try {
            List<TransactionCumulDTO> transactions = transactionRepository
                    .findDestinataireWithMoreThanNExpediteurs(nombre);
            List<TransactionCumulDTO> result = new ArrayList<>();

            for (TransactionCumulDTO cumulDTO : transactions) {
                Transaction transaction = cumulDTO.getTransaction();

                // Mapper Transaction vers TransactionDTO
                TransactionDTO dto = transactionMapper.apply(transaction);
                dto.setMontantTransaction(cumulDTO.getMontantCumul());

                // Charger le type de transaction
                Long typeTransactionId = transaction.getTypeTransaction();
                if (typeTransactionId != null) {
                    TypeOperationDTO typeOperationDTO = typeOperationImpl.detail(typeTransactionId);
                    dto.setTypeTransaction(typeOperationDTO);
                }

                // Charger le client
                Long expediteurId = transaction.getExpediteur();
                if (expediteurId != null) {
                    try {
                        ClientDTO client = feignServiceClient.getClientByNumeroCni(expediteurId);
                        dto.setClient(client);
                    } catch (Exception e) {
                        dto.setClient(null);
                        System.out.println("Erreur client ID : " + expediteurId + " — " + e.getMessage());
                    }
                }

                // Injecter le DTO enrichi dans le champ transactionDto
                cumulDTO.setTransactionDto(dto);

                result.add(cumulDTO);
            }

            return result;

        } catch (Exception e) {
            throw new UnsupportedOperationException("Erreur lors du chargement des transactions cumulées", e);
        }

    }

    @Override
    public List<TransactionCumulDTO> loadClientsWithHighCumulativeAmount(Long montant) {
        try {
            List<TransactionCumulDTO> transactions = transactionRepository.loadClientsWithHighCumulativeAmount(montant);
            List<TransactionCumulDTO> result = new ArrayList<>();

            for (TransactionCumulDTO cumulDTO : transactions) {
                Transaction transaction = cumulDTO.getTransaction();

                // Mapper Transaction vers TransactionDTO
                TransactionDTO dto = transactionMapper.apply(transaction);
                dto.setMontantTransaction(cumulDTO.getMontantCumul());

                // Charger le type de transaction
                Long typeTransactionId = transaction.getTypeTransaction();
                if (typeTransactionId != null) {
                    TypeOperationDTO typeOperationDTO = typeOperationImpl.detail(typeTransactionId);
                    dto.setTypeTransaction(typeOperationDTO);
                }

                // Charger le client
                Long expediteurId = transaction.getExpediteur();
                if (expediteurId != null) {
                    try {
                        ClientDTO client = feignServiceClient.getClientByNumeroCni(expediteurId);
                        dto.setClient(client);
                    } catch (Exception e) {
                        dto.setClient(null);
                        System.out.println("Erreur client ID : " + expediteurId + " — " + e.getMessage());
                    }
                }

                // Injecter le DTO enrichi dans le champ transactionDto
                cumulDTO.setTransactionDto(dto);

                result.add(cumulDTO);
            }

            return result;

        } catch (Exception e) {
            throw new UnsupportedOperationException("Erreur lors du chargement des transactions cumulées", e);
        }
    }

    @Override
    public List<TransactionDTO> getTransactionByNumeroCNI(Long numeroCni) {

        List<Transaction> transactions = transactionRepository.findByExpediteur(numeroCni);
        List<TransactionDTO> transactionDTOs = new ArrayList<>();
        for (Transaction transaction : transactions) {
            TransactionDTO dto = transactionMapper.apply(transaction);
            transactionDTOs.add(dto);
        }

        return transactionDTOs;

    }

    private void declencherAlerteEtException(ClientDTO client, String reference, String raison) {
        AlerteDTO alerte = new AlerteDTO();
        alerte.setId(null);
        alerte.setDate(LocalDateTime.now());
        alerte.setReference(reference);
        alerte.setRaison("Le client " + client.getNom().toUpperCase() + " " +
                client.getPrenom().toUpperCase() + " ayant l'ID " + client.getId() + " " + raison);
        alerteImpl.creerAlerte(alerte);
    }

}
