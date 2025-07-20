package com.sprintpay.kyc.msclient.service.query;

import com.sprintpay.kyc.msclient.model.Client;
import com.sprintpay.kyc.msclient.model.Client_;
import com.sprintpay.kyc.msclient.pojo.NatureClient;
import com.sprintpay.kyc.msclient.pojo.Profil;
import com.sprintpay.kyc.msclient.proxy.MsConfigProxy;
import com.sprintpay.kyc.msclient.repository.ClientRepository;
import com.sprintpay.kyc.msclient.repository.NatureClientProfilRepository;
import com.sprintpay.kyc.msclient.service.criteria.ClientCriteria;
import com.sprintpay.kyc.msclient.service.dto.ClientDTO;
import com.sprintpay.kyc.msclient.service.mapper.ClientMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.jhipster.service.QueryService;

@Service
@Transactional(readOnly = true)
public class ClientQueryService extends QueryService<Client> {

    private final ClientRepository clientRepository;
    private final ClientMapper clientMapper;
    private final NatureClientProfilRepository natureClientProfilRepository;
    private final MsConfigProxy msConfigProxy;


    public ClientQueryService(ClientRepository clientRepository, ClientMapper clientMapper,
                              NatureClientProfilRepository natureClientProfilRepository,
                              MsConfigProxy msConfigProxy) {
        this.clientRepository = clientRepository;
        this.clientMapper = clientMapper;
        this.natureClientProfilRepository = natureClientProfilRepository;
        this.msConfigProxy = msConfigProxy;
    }


    public Page<ClientDTO> findByCriteria(ClientCriteria criteria, Pageable pageable) {
        Specification<Client> specification = createSpecification(criteria);
        return clientRepository.findAll(specification, pageable).map(client -> {
            ClientDTO dto = clientMapper.apply(client);

            natureClientProfilRepository.findByIdClient(client.getId()).ifPresent(ncp -> {
                System.out.println("avant"+ncp);
                try {

                    NatureClient natureClient = msConfigProxy.afficherNatureClient(ncp.getIdnatureClient());
                    Profil profil = msConfigProxy.afficherProfil(ncp.getIdProfil());
                    dto.setNatureClient(natureClient);
                    dto.setProfil(profil);
                } catch (Exception e) {
                    e.printStackTrace(); // Affiche la stacktrace complète
                    System.out.println("Erreur lors de la récupération du profil ou natureClient pour client ID " + client.getId() + ": " + e.getMessage());
                }

            });

            return dto;
        });
    }


    public long countByCriteria(ClientCriteria criteria) {
        return clientRepository.count(createSpecification(criteria));
    }

    private Specification<Client> createSpecification(ClientCriteria criteria) {
        Specification<Client> specification = Specification.where(null);

        if (criteria != null) {
            if (criteria.getNom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getNom(), Client_.nom));
            }
            if (criteria.getPrenom() != null) {
                specification = specification.and(buildStringSpecification(criteria.getPrenom(), Client_.prenom));
            }
            if (criteria.getTelephone() != null) {
                specification = specification.and(buildStringSpecification(criteria.getTelephone(), Client_.telephone));
            }
            if (criteria.getVille() != null) {
                specification = specification.and(buildStringSpecification(criteria.getVille(), Client_.ville));
            }
//            if (criteria.getNumeroCni() != null) {
//                specification = specification.and(buildStringSpecification(criteria.getNumeroCni(), Client_.numeroCni));
//            }
            if (criteria.getStatut() != null) {
                specification = specification.and(buildSpecification(criteria.getStatut(), Client_.statut));
            }
        }

        return specification;
    }
}
