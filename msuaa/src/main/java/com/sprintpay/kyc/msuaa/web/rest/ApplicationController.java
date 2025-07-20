package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.service.ApplicationService;
import com.sprintpay.kyc.msuaa.service.dto.ApplicationDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("http://localhost:4200")
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService service;

    @PostMapping("/application")
    public ApplicationDTO create(@RequestBody ApplicationDTO dto) {
        return service.creer(dto);
    }

    @GetMapping("/application/{id}")
    public ApplicationDTO getById(@PathVariable Long id) {
        return service.recupererApplicationParId(id);
    }

    @GetMapping("/applications")
    public List<ApplicationDTO> getAll() {
        return service.listerApplication();
    }

    @PutMapping("/application/{id}")
    public ApplicationDTO update(
            @PathVariable Long id,
            @RequestBody ApplicationDTO dto) {
       return service.modifierApplication(id, dto);
    }

    @DeleteMapping("/application/{id}")
    public void delete(@PathVariable Long id) {
        service.supprimer(id);

    }
}
