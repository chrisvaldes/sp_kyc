package com.sprintpay.kyc.msclient.web.rest;
 
import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.service.ClientService;
import com.sprintpay.kyc.msclient.service.criteria.ClientCriteria;
import com.sprintpay.kyc.msclient.service.dto.ClientDTO;
import com.sprintpay.kyc.msclient.service.impl.ClientImpl;
import com.sprintpay.kyc.msclient.service.query.ClientQueryService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.PaginationUtil;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/client")
public class ClientController {

    private final ClientService clientService;


    private final ClientImpl clientImpl;

    private final ClientQueryService clientQueryService;

    @PostMapping
    public ClientDTO creerClient(@RequestBody ClientDTO clientDTO) {
        return clientService.creerclient(clientDTO);
    }

    @DeleteMapping("/{id}")
    public void supprimerClient(@PathVariable Long id) {
        clientService.supprimerclient(id);
    }

    @GetMapping
    public ResponseEntity<List<ClientDTO>> listerClients(
            @ParameterObject Pageable pageable,
            @ParameterObject ClientCriteria criteria,
            HttpServletRequest request) {
        Page<ClientDTO> page = clientQueryService.findByCriteria(criteria, pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(
                ServletUriComponentsBuilder.fromRequest(request),
                page);
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @PutMapping("/{id}/activer")
    public ResponseEntity<String> debloquerCLient(@PathVariable Long id) {
        clientService.debloquerCLient(id);
        return ResponseEntity.ok("Client activé et blacklisté avec succès.");
    }

    @PutMapping("/{id}")
    public ClientDTO modifierClient(@PathVariable Long id, @RequestBody ClientDTO clientDTO) {
        return clientService.modifierclient(id, clientDTO);
    }

    @GetMapping("/{id}") // <-- Nouveau endpoint
    public ClientDTO afficherClient(@PathVariable Long id) {
        return clientService.afficherclient(id);
    }

    @GetMapping("/isblacklist/{isblaclist}")
    public List<ClientDTO> afficherClient(@PathVariable Boolean isblaclist) {
        return clientService.afficherclient(isblaclist);
    }

    // @PutMapping("/{id}/isblacklist")
    // public ClientDTO changerstatutClient(@PathVariable Long id, @RequestParam
    // Boolean isblaclist) {
    // return clientService.changerstatutclient( isblaclist, id);
    // }



    @GetMapping("/{id}/solde")
    public Long soldeClient(@PathVariable Long id) {
        return clientService.soldeclient(id);
    }

    @PostMapping("/{id}/crediter-solde")
    public Long creditersoldeclient(@PathVariable Long id, @RequestParam Long montant) {
        return clientService.creditersoldeclient(id, montant);
    }

    @PostMapping("/{id}/debiter-solde")
    public Long debitersoldeclient(@PathVariable Long id, @RequestParam Long montant) {
        return clientService.debitersoldeclient(id, montant);
    }

    @GetMapping("/by-cni/{numeroCni}")
    public ResponseEntity<ClientDTO> getClientByNumeroCni(@PathVariable Long numeroCni) {
        ClientDTO clientDTO = clientService.afficherClientParNumeroCni(numeroCni);
        return ResponseEntity.ok(clientDTO);
    }

    @GetMapping("/telephone/{numero}")
    public ResponseEntity<ClientDTO> getClientByTelephone(@PathVariable String numero) {
        ClientDTO clientDTO = clientImpl.afficherClientParNumero(numero);
        return ResponseEntity.ok(clientDTO);
    }
    @PutMapping("/{id}/motif")
    public ClientDTO bloqueerClient(@PathVariable Long id, @RequestParam String motif) {
        return clientImpl.bloquerclient(id, motif);
    }

    @GetMapping("/non-vus")
    public List<Client> getNotificationsClients() {
        return clientImpl.getClientsNonVusEnLigne();
    }

    @GetMapping("/count")
    public long countNotifications() {
        return clientImpl.countNotificationsNonVues();
    }

    @PostMapping("/vu/{idClient}")
    public void marquerCommeVu(@PathVariable Long idClient) {
        clientImpl.marquerClientCommeVu(idClient);
    }

}
