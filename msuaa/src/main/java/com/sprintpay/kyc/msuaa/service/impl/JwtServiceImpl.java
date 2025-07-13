package com.sprintpay.kyc.msuaa.service.impl;

import com.sprintpay.kyc.msuaa.model.Utilisateur;
import com.sprintpay.kyc.msuaa.model.UtilisateurDetails;
import com.sprintpay.kyc.msuaa.service.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
@Service
@ConfigurationProperties(prefix = "sp.security.authentication.jwt")

public class JwtServiceImpl implements JwtService {
    // Injecte sp.security.authentication.jwt.secret
    @Value("${sp.security.authentication.jwt.secret}")
    private String secret;
    // Injecte sp.security.authentication.jwt.expirationMs
    @Value("${sp.security.authentication.jwt.expirationMs}")
    private long expirationMs;

    @Override
    public String extractUsername(String token)
    {
        return extractClaim(token,Claims::getSubject);
    }


    @Override
    public <T> T extractClaim(String token, Function<Claims,T> claimsResolver)
    {
        final Claims claims=extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims( String token)
    {
        return Jwts
                .parserBuilder()
                .setSigningKey(getSignInKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    @Override
    public String generateToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        // Récupérer l'utilisateur complet
        Utilisateur utilisateur = ((UtilisateurDetails) userDetails).getUtilisateur();

        // Ajouter les claims personnalisés
        claims.put("id", utilisateur.getId());
        claims.put("nom", utilisateur.getNom());
        claims.put("prenom", utilisateur.getPrenom());
        claims.put("dateDeNaissance", utilisateur.getDateDeNaissance());
        claims.put("email", utilisateur.getEmail()); // Ajoute l'email
        claims.put("telephone", utilisateur.getTelephone());
        claims.put("adresse", utilisateur.getAdresse());
        claims.put("role", utilisateur.getRole());
        claims.put("isActive", utilisateur.getIsActive());
        if (utilisateur.getApplication() != null) {
            claims.put("applicationId", utilisateur.getApplication().getId());
        }

        return generateToken(claims, userDetails);
    }

    @Override
    public String generateToken(Map<String, Object> extraClaims, UserDetails userDetails) {
        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expirationMs))
                .signWith(getSignInKey(), SignatureAlgorithm.HS256)
                .compact();
    }


    @Override
    public boolean isTokenValid(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername())) && !isTokenExpired(token);
    }


    @Override
    public boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }


    @Override
    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public String generateRefreshToken(UserDetails userDetails, int days) {
        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date())
                .setExpiration(Date.from(Instant.now().plus(days, ChronoUnit.DAYS))) // durée personnalisée
                .signWith(getSignInKey(), SignatureAlgorithm.HS256)
                .compact();
    }



    private Key getSignInKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secret);

        return Keys.hmacShaKeyFor(keyBytes);
    }


}
