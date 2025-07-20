package com.sprintpay.kyc.msclient.service;

import com.sprintpay.kyc.msclient.service.dto.ClientDTO;

import java.util.List;

public interface ClientService {
    ClientDTO creerclient(ClientDTO clientDTO);
    void supprimerclient(Long id);
    List<ClientDTO> listerclient();
    ClientDTO modifierclient(Long id, ClientDTO clientDTO);
    ClientDTO afficherclient(Long id);
    List <ClientDTO> afficherclient(Boolean isblaclist);
    ClientDTO bloquerclient(Long id, String motif);
    ClientDTO changerstatutclient(Boolean isblaclist, Long id);
    ClientDTO afficherClientParNumeroCni(Long numeroCni);

    ClientDTO afficherClientParNumero(String numero);


    Long soldeclient(Long id);
    Long creditersoldeclient(Long id, Long montant);
    Long debitersoldeclient(Long id, Long montant);
    void debloquerCLient(Long clientId);




}
