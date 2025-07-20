package com.sprintpay.kyc.msuaa.model;

import jakarta.persistence.*;
import lombok.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.pulsar.PulsarProperties;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Slf4j
@Table(name = "valeur_champ")
public class ValeurChamp {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private String valeur;

    @ManyToOne(cascade = CascadeType.PERSIST)
    @JoinColumn(name = "champ_id")
    private Champ champ;

    private long idClient;

}
