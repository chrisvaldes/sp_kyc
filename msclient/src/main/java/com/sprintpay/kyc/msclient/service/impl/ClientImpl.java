package com.sprintpay.kyc.msclient.service.impl;

import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.model.Enumeration.Statut;
import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.pojo.NatureClient;
import com.sprintpay.kyc.msclient.pojo.Profil;
import com.sprintpay.kyc.msclient.proxy.MsConfigProxy;
import com.sprintpay.kyc.msclient.repository.ClientRepository;
import com.sprintpay.kyc.msclient.repository.NatureClientProfilRepository;
import com.sprintpay.kyc.msclient.service.ClientService;
import com.sprintpay.kyc.msclient.service.EmailService;
import com.sprintpay.kyc.msclient.service.dto.ClientDTO;
import com.sprintpay.kyc.msclient.service.mapper.ClientMapper;
import com.sprintpay.kyc.msclient.web.error.ClientException;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClientImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final NatureClientProfilRepository natureClientProfilRepository;
    private final ClientMapper clientMapper;
    private final MsConfigProxy msConfigProxy;

    @Override
    public ClientDTO creerclient(ClientDTO clientDTO) {
        NatureClientProfil natureClientProfil = new NatureClientProfil();
        ClientDTO clientDTO1 = new ClientDTO();

        if (clientRepository.existsByEmailOrNumeroCni(clientDTO.getEmail(), clientDTO.getNumeroCni())) {
            throw new ClientException("Un client avec cette adresse mail ou ce numero de CNI '" + clientDTO.getEmail()
                    + "/" + clientDTO.getNumeroCni() + "' existe déjà.");
        }

        Client client = new Client();

        client.setNom(clientDTO.getNom());
        client.setPrenom(clientDTO.getPrenom());
        client.setSolde(clientDTO.getSolde());
        client.setStatut(clientDTO.getStatut());
        client.setVille(clientDTO.getVille());
        client.setIsblaclist(false);
        client.setEmail(clientDTO.getEmail());
        client.setNumeroCni(clientDTO.getNumeroCni());
        client.setDateNaissance(clientDTO.getDateNaissance());
        client.setLieuNaissance(clientDTO.getLieuNaissance());
        client.setTelephone(clientDTO.getTelephone());
        client.setDateCreation(LocalDateTime.now());
        // Gérer le cas en ligne vs agence (cloche de notification)
        client.setIsFromWeb(Boolean.TRUE.equals(clientDTO.getIsFromWeb()));
        client.setVueParAdmin(false); // toujours false à la création
        Client saved = clientRepository.save(client);
        natureClientProfil.setIdClient(saved.getId());

        natureClientProfil.setIdProfil(clientDTO.getProfil().getId());
        natureClientProfil.setIdnatureClient(clientDTO.getNatureClient().getId());
        natureClientProfilRepository.save(natureClientProfil);
        clientDTO1 = clientMapper.apply(saved);
        clientDTO1.setProfil(msConfigProxy.afficherProfil(clientDTO.getProfil().getId()));
        clientDTO1.setNatureClient(msConfigProxy.afficherNatureClient(clientDTO.getNatureClient().getId()));

        return clientDTO1;
    }

    @Override
    public void supprimerclient(Long id) {
        if (!clientRepository.existsById(id)) {
            throw new ClientException("Client introuvable avec l'identifiant : " + id);
        }
        clientRepository.deleteById(id);
    }

    @Override
    public List<ClientDTO> listerclient() {
        List<Client> clients = clientRepository.findAll();
        return clients.stream()
                .map(clientMapper::apply)
                .collect(Collectors.toList());

    }

    @Override
    public void debloquerCLient(Long clientId) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new EntityNotFoundException("Client avec l'ID " + clientId + " introuvable."));

        client.setStatut(Statut.Actif);
        client.setIsblaclist(false);

        clientRepository.save(client);
    }

    @Override
    public ClientDTO modifierclient(Long id, ClientDTO clientDTO) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ClientException("Client introuvable avec l'identifiant : " + id));

        client.setNom(clientDTO.getNom());
        client.setPrenom(clientDTO.getPrenom());
        client.setEmail(clientDTO.getEmail());
        client.setTelephone(clientDTO.getTelephone());
        client.setVille(clientDTO.getVille());
        client.setLieuNaissance(clientDTO.getLieuNaissance());
        client.setDateNaissance(clientDTO.getDateNaissance());
        client.setIsblaclist(clientDTO.getIsblaclist());
        client.setStatut(clientDTO.getStatut());

        Client updatedClient = clientRepository.save(client);
        return clientMapper.apply(updatedClient);
    }

    @Override
    public ClientDTO afficherclient(Long id) {
        Optional<Client> clientOpt = clientRepository.findById(id);
        if (!clientOpt.isPresent()) {
            throw new ClientException("Client introuvable avec l'identifiant : " + id);
        }

        Client client = clientOpt.get();
        ClientDTO dto = clientMapper.apply(client);

        // Recherche du mapping NatureClientProfil pour enrichir le DTO
        natureClientProfilRepository.findByIdClient(id).ifPresent(ncp -> {
            try {
                NatureClient natureClient = msConfigProxy.afficherNatureClient(ncp.getIdnatureClient());
                Profil profil = msConfigProxy.afficherProfil(ncp.getIdProfil());

                dto.setNatureClient(natureClient);
                dto.setProfil(profil);
            } catch (Exception e) {
                // Gestion d'erreur optionnelle : logs ou exception personnalisée
                // log.warn("Erreur lors de l'enrichissement du client ID {} : {}", id,
                // e.getMessage());
            }
        });

        return dto;
    }

    @Override
    public List<ClientDTO> afficherclient(Boolean isblaclist) {
        List<Client> clients = clientRepository.findAllByIsblaclist(isblaclist);
        return clients.stream()
                .map(clientMapper::apply)
                .collect(Collectors.toUnmodifiableList());

    }

    @Autowired
    private EmailService emailService;

    @Override
    public ClientDTO bloquerclient(Long id, String motif) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ClientException("Client avec l'ID " + id + " introuvable."));

        client.setIsblaclist(true);
        client.setMotif(motif);
        client.setStatut(Statut.Inactif); // Peu importe l'état précédent
        clientRepository.save(client);

        // 🔔 Envoi de l'email
        String sujet = "Blocage de votre compte";
        String corps = String.format(
                "Bonjour %s %s,<br><br>"
                        + "Votre compte a été temporairement bloqué pour le motif suivant : <strong>%s</strong>.<br><br>"
                        + "Veuillez consulter le lien ci-dessous pour soumettre à nouveau vos documents à jour.",
                client.getPrenom(), client.getNom(), motif);
        System.out.println(client.getEmail());

        emailService.envoyerEmail(client.getEmail(), sujet, corps, true);

        return clientMapper.apply(client);
    }

    @Override
    public ClientDTO changerstatutclient(Boolean isblaclist, Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new ClientException("Client avec l'ID " + id + " introuvable."));

        client.setIsblaclist(isblaclist);
        clientRepository.save(client);

        return clientMapper.apply(client);
    }

    @Override
    public ClientDTO afficherClientParNumeroCni(Long numeroCni) {
        Optional<Client> clientOpt = clientRepository.findByNumeroCni(numeroCni);
        if (!clientOpt.isPresent()) {
            throw new ClientException("Client introuvable avec le numéro CNI : " + numeroCni);
        }

        Client client = clientOpt.get();
        ClientDTO dto = clientMapper.apply(client);

        natureClientProfilRepository.findByIdClient(client.getId()).ifPresent(ncp -> {
            try {
                NatureClient natureClient = msConfigProxy.afficherNatureClient(ncp.getIdnatureClient());
                Profil profil = msConfigProxy.afficherProfil(ncp.getIdProfil());
                dto.setNatureClient(natureClient);
                dto.setProfil(profil);
            } catch (Exception e) {
                // Optionnel : log ou rethrow
            }
        });

        return dto;
    }

    @Override
    public Long soldeclient(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        return client.getSolde();
    }

    @Override
    public Long creditersoldeclient(Long id, Long montant) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        client.setSolde(client.getSolde() + montant);
        clientRepository.save(client);
        return client.getSolde();
    }

    @Override
    public Long debitersoldeclient(Long id, Long montant) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));

        if (client.getSolde() < montant) {
            throw new RuntimeException("Solde insuffisant");
        }

        client.setSolde(client.getSolde() - montant);
        clientRepository.save(client);
        return client.getSolde();
    }

    @Override
    public ClientDTO afficherClientParNumero(String numero) {
        Optional<Client> clientfind = clientRepository.findByTelephone(numero);
        if (!clientfind.isPresent()) {
            throw new ClientException("Client introuvable avec le numéro : " + numero);
        }

        Client client = clientfind.get();
        ClientDTO dto = clientMapper.apply(client);

        natureClientProfilRepository.findByIdClient(client.getId()).ifPresent(ncp -> {
            try {
                NatureClient natureClient = msConfigProxy.afficherNatureClient(ncp.getIdnatureClient());
                Profil profil = msConfigProxy.afficherProfil(ncp.getIdProfil());
                dto.setNatureClient(natureClient);
                dto.setProfil(profil);
            } catch (Exception e) {
                // Optionnel : log ou rethrow
            }
        });

        return dto;
    }

    public List<Client> getClientsNonVusEnLigne() {
        return clientRepository.findByIsFromWebTrueAndVueParAdminFalseOrderByDateCreationDesc();
    }

    public long countNotificationsNonVues() {
        return clientRepository.countByIsFromWebTrueAndVueParAdminFalse();
    }

    public void marquerClientCommeVu(Long idClient) {
        Client client = clientRepository.findById(idClient)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        client.setVueParAdmin(true);
        clientRepository.save(client);
    }

}
