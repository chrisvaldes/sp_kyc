package com.sprintpay.kyc.msconfig.model;

import com.sprintpay.kyc.msconfig.model.Enumeration.Duree;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProfilConfig {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private long nbrMaxOperation;
    private long montantMaxCumule;
    private long montantMaxParOperation;
    private long typeOperationId;
    private long serviceId;

    @ManyToOne
    @JoinColumn(name = "group_id")
    private Groupe groupe;

    @ManyToOne
    @JoinColumn(name = "profil_id")
    private Profil profil;

    @ManyToOne
    @JoinColumn(name = "natureClient_id")
    private NatureClient natureClient;

    @Enumerated(EnumType.STRING)
    private Duree duree;


}
