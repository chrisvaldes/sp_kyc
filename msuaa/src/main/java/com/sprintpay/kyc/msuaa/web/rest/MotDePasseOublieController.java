package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.service.dto.ResetPasswordDTO;
import com.sprintpay.kyc.msuaa.service.impl.MotDePasseOublieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.NoSuchElementException;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/mot-de-passe")
public class MotDePasseOublieController {
    private final MotDePasseOublieService motDePasseOublieService;



    @PostMapping("/demander")
    public ResponseEntity<Void> demanderReinitialisation(@RequestParam String email) {
        try {
            motDePasseOublieService.sendForgotPasswordEmail(email);
            return ResponseEntity.ok().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


//    @PostMapping("/verifier")
//    public ResponseEntity<String> verifierOtp(@RequestParam String email, @RequestParam String otp) {
//        motDePasseOublieService.verifierOTP(email, otp);
//        return ResponseEntity.ok("OTP vérifié avec succès");
//    }

    @PostMapping("/reinitialiser")
    public ResponseEntity<String> reinitialiserMotDePasse(
           @RequestBody ResetPasswordDTO resetPasswordDTO) {
        if (!resetPasswordDTO.getMotDePasse().equals(resetPasswordDTO.getConfirmerMotDePasse()))
            throw new RuntimeException("Les mots de passe ne correspondent pas");
        motDePasseOublieService.reinitialiserMotDePasse(resetPasswordDTO);

        return ResponseEntity.status(HttpStatus.OK).build();
    }
}
