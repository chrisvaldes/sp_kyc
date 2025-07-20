package com.sprintpay.kyc.msuaa.web.rest;

import com.sprintpay.kyc.msuaa.service.ValeurChampService;
import com.sprintpay.kyc.msuaa.service.dto.ValeurChampDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/valeur-champs")
@RequiredArgsConstructor
public class ValeurChampController {

    private final ValeurChampService service;

    @GetMapping
    public ResponseEntity<List<ValeurChampDTO>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ValeurChampDTO> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<ValeurChampDTO> create(@RequestBody ValeurChampDTO dto) {
        return new ResponseEntity<>(service.create(dto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ValeurChampDTO> update(@PathVariable Integer id, @RequestBody ValeurChampDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }
    @GetMapping("/client/{idClient}")
    public ResponseEntity<List<ValeurChampDTO>> getValeurChampsByClientId(@PathVariable long idClient) {
        List<ValeurChampDTO> result = service.getValeurChampsByClientId(idClient);
        return ResponseEntity.ok().body(result);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }


}

