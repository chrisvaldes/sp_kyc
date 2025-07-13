package com.sprintpay.kyc.msuaa.service;


import com.sprintpay.kyc.msuaa.response.AuthenticationResponse;
import com.sprintpay.kyc.msuaa.service.dto.LoginDTO;
import com.sprintpay.kyc.msuaa.service.dto.UtilisateurDTO;
import org.springframework.http.ResponseEntity;

public interface AuthenticationService {

    ResponseEntity<UtilisateurDTO> enregistrer(UtilisateurDTO utilisateurDTO);

    AuthenticationResponse  login(LoginDTO loginDTO);

    UtilisateurDTO getUserInfo(String token);


    // Déclaration de la signature pour la récupération de la liste des clients (si implémentée)
    // List<ClientDTO> getClients();
}



