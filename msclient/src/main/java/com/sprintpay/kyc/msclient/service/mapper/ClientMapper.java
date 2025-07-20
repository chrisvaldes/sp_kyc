package com.sprintpay.kyc.msclient.service.mapper;

import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.model.NatureClientProfil;
import com.sprintpay.kyc.msclient.service.dto.ClientDTO;


import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Component;

import java.util.function.Function;

@Component
public class ClientMapper implements Function<Client, ClientDTO> {

    @Override
    public ClientDTO apply(Client client) {
        ClientDTO clientDTO = new ClientDTO();
        BeanUtils.copyProperties(client, clientDTO);  // Copier les propriétés de l'entité Client vers le DTO
        return clientDTO;
    }

    public Client mapToEntity(ClientDTO clientDTO) {
        Client client = new Client();
        BeanUtils.copyProperties(clientDTO, client);  // Copier les propriétés du DTO vers l'entité Client
        return client;
    }
}
