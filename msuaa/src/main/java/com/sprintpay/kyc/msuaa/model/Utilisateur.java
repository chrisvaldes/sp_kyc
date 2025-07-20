package com.sprintpay.kyc.msuaa.model;
import com.sprintpay.kyc.msuaa.model.enumeration.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Date;
import java.util.List;

@Entity
@Builder
@NoArgsConstructor
@ToString
@Getter
@Setter
@AllArgsConstructor
@Table(name = "utilisateur")
public class Utilisateur implements  Serializable {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nom;

    private String prenom;

    private Date dateDeNaissance;


    @Column(unique = true,nullable = false)
    private String email;

    private String telephone;

    @Size(min = 6, message = "Le mot de passe doit contenir au moins 6 caractères")
    private String motDePasse;

    private String adresse;

    @Column
    private String otp;


    @Enumerated(EnumType.STRING)

    private Role role;

    private Boolean isActive;


    @CreationTimestamp
    @Column(name = "cree_a", updatable = false, nullable = false)
    private LocalDateTime creerA;

    /**
     * Date de dernière mise à jour : ré-initialisée à chaque modification
     */
    @UpdateTimestamp
    @Column(name = "mis_a_jour_a", nullable = false)
    private LocalDateTime misAJourA;

    @ManyToOne
    @JoinColumn(name = "application_id")
    private Application application;





}


