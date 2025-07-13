package com.sprintpay.kyc.msuaa.model;
import com.sprintpay.kyc.msuaa.model.enumeration.TypeChamp;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Entity
@Table(name = "champ")
public class Champ {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String nom;

    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeChamp type;

    @ElementCollection
    @CollectionTable(name = "champ_valeurs_enum", joinColumns = @JoinColumn(name = "champ_id"))
    @Column(name = "valeur",nullable = true)
    private List<String> valeursEnum;

    @ElementCollection
    @CollectionTable(name = "champ_valeurs_boolean", joinColumns = @JoinColumn(name = "champ_id"))
    @Column(name = "valeur", nullable = true)
    private List<String> valeursBoolean;


    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false)
    private Service service;
}