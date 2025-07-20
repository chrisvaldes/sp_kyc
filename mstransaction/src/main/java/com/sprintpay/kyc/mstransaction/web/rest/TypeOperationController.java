package com.sprintpay.kyc.mstransaction.web.rest;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.sprintpay.kyc.mstransaction.model.TypeOperation;
import com.sprintpay.kyc.mstransaction.service.dto.TypeOperationDTO;
import com.sprintpay.kyc.mstransaction.service.impl.TypeOperationImpl; 

@RestController
@RequestMapping("api/typeoperation")
public class TypeOperationController {

    private TypeOperationImpl typeOperationImpl;

    public TypeOperationController(TypeOperationImpl typeOperationImpl) {
        this.typeOperationImpl = typeOperationImpl;
    }

    @PostMapping
    public ResponseEntity<TypeOperationDTO> creer(@RequestBody TypeOperationDTO typeOperationDTO) {
        
        return ResponseEntity.ok(this.typeOperationImpl.creer(typeOperationDTO));
    }

    @GetMapping
    public ResponseEntity<List<TypeOperationDTO>> liste() { 
 
        return ResponseEntity.ok(this.typeOperationImpl.liste());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TypeOperationDTO> typeOperationParId(@PathVariable Long id){
        return ResponseEntity.ok(this.typeOperationImpl.detail(id));
        
    }

    @PutMapping("/{id}")
    public ResponseEntity<TypeOperationDTO> updateTypeOperation( @PathVariable Long id, @RequestBody TypeOperationDTO typeOperationDTO
    ) {
        TypeOperationDTO updated = typeOperationImpl.update(id, typeOperationDTO);
        return ResponseEntity.ok(updated);
    }
    
    @DeleteMapping("{id}")
    public ResponseEntity<TypeOperationDTO> supprimer(@PathVariable Long id){
        return ResponseEntity.ok(this.typeOperationImpl.supprimer(id));
    }

}
