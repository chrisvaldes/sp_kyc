package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.service.Service;
import com.sprintpay.kyc.msuaa.service.dto.ServiceDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class ServiceController {
    private final Service serviceService;

    @PostMapping("/service")
    public ResponseEntity<ServiceDTO> creer(@RequestBody ServiceDTO dto) {
        ServiceDTO created = serviceService.creer(dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceDTO> recupererServiceParId(@PathVariable Integer id) {
        ServiceDTO dto = serviceService.recupererServiceParId(id);
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/services")
    public ResponseEntity<List<ServiceDTO>> listerService() {
        List<ServiceDTO> list = serviceService.listerService();
        return ResponseEntity.ok(list);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServiceDTO> modifierService(
            @PathVariable Integer id,
            @RequestBody ServiceDTO dto) {
        ServiceDTO updated = serviceService.modifierService(id, dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerService(@PathVariable Integer id) {
        serviceService.supprimerService(id);
        return ResponseEntity.noContent().build();
    }
}
