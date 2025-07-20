package com.sprintpay.kyc.msclient.web.rest;

 
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import com.sprintpay.kyc.msclient.utils.MultipartInputStreamFileResource;
 
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException; 

@RestController
@RequestMapping("/api")
public class FaceVerificationController {

    private final RestTemplate restTemplate;

    public FaceVerificationController(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @PostMapping("/verify") 
    public ResponseEntity<String> verifyFaces(@RequestParam("photo_client") MultipartFile photoClient,
                                              @RequestParam("photo_id") MultipartFile photoId) throws IOException {

        String fastApiUrl = "http://localhost:8000/verify/";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        // Envoi des fichiers au service FastAPI
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("photo_client", new MultipartInputStreamFileResource(photoClient.getInputStream(), photoClient.getOriginalFilename()));
        body.add("photo_id", new MultipartInputStreamFileResource(photoId.getInputStream(), photoId.getOriginalFilename()));

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        ResponseEntity<String> response = restTemplate.postForEntity(fastApiUrl, requestEntity, String.class);

        return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
    }
}
