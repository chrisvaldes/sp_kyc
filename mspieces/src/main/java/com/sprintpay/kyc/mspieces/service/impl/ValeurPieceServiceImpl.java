package com.sprintpay.kyc.mspieces.service.impl;

import com.sprintpay.kyc.mspieces.model.ValeursPiece;
import com.sprintpay.kyc.mspieces.model.enumeration.TypePiece;
import com.sprintpay.kyc.mspieces.repository.ValeursPieceRepository;
import com.sprintpay.kyc.mspieces.service.ValeursPieceService;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceDTO;
import com.sprintpay.kyc.mspieces.service.dto.ValeurPieceWithUrlDTO;
import com.sprintpay.kyc.mspieces.service.mapper.ValeursPieceMapper;
import io.minio.*;
import io.minio.http.Method;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.Duration;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ValeurPieceServiceImpl implements ValeursPieceService {
    private final MinioClient minioClient;
    private final ValeursPieceRepository repo;
    private final ValeursPieceMapper mapper;

    @Override
    @Transactional
    public List<ValeurPieceDTO> uploadDocuments(
            TypePiece typePiece,
            MultipartFile[] faceAvant,
            MultipartFile[] faceArriere,
            ValeurPieceDTO metaInit
    ) throws Exception {
        String pieceBucket = typePiece.name().toLowerCase();
        String photoBucket = "photo";

        // 1. S'assurer que les buckets existent
        ensureBucketExists(pieceBucket);
        if (metaInit.getPhotoClient() != null && !metaInit.getPhotoClient().isEmpty()) {
            ensureBucketExists(photoBucket);
        }

        List<ValeurPieceDTO> results = new ArrayList<>();

        // 2. Upload de la photo du client si présente
        String photoKey = null;
        if (metaInit.getPhotoClient() != null && !metaInit.getPhotoClient().isEmpty()) {
            MultipartFile photoFile = metaInit.getPhotoClient();
            validateFile(photoFile);

            photoKey = "photo_client_" + metaInit.getClientId() + "_" +
                    UUID.randomUUID() + "_" +
                    photoFile.getOriginalFilename().replaceAll("\\s+", "_");

            uploadToMinio(photoBucket, photoKey, photoFile);
        }

        // 3. Upload des pièces (face avant et arrière)
        for (int i = 0; i < faceAvant.length; i++) {
            MultipartFile avantFile = faceAvant[i];
            MultipartFile arriereFile = (i < faceArriere.length) ? faceArriere[i] : null;

            validateFile(avantFile);
            String keyAvant = generateMinioKey("avant", avantFile);

            uploadToMinio(pieceBucket, keyAvant, avantFile);

            String keyArriere = null;
            if (arriereFile != null && !arriereFile.isEmpty()) {
                validateFile(arriereFile);
                keyArriere = generateMinioKey("arriere", arriereFile);
                uploadToMinio(pieceBucket, keyArriere, arriereFile);
            }

            ValeurPieceDTO dto = ValeurPieceDTO.builder()
                    .nom(pieceBucket + "_" + UUID.randomUUID())
                    .typePiece(typePiece)
                    .faceAvant(pieceBucket + "/" + keyAvant)
                    .faceArriere(keyArriere == null ? null : pieceBucket + "/" + keyArriere)
                    .dateDelivrance(metaInit.getDateDelivrance())
                    .dateExpiration(metaInit.getDateExpiration())
                    .lieuDelivrance(metaInit.getLieuDelivrance())
                    .autorite(metaInit.getAutorite())
                    .dateUpload(LocalDate.now())
                    .clientId(metaInit.getClientId())
                    .photo(photoKey != null ? photoBucket + "/" + photoKey : null)
                    .build();

            ValeursPiece saved = repo.save(mapper.mapToEntity(dto));
            results.add(mapper.apply(saved));
        }

        return results;
    }




    private String buildPresignedUrl(String path) throws Exception {
        if (path == null || path.isEmpty()) {
            System.out.println("buildPresignedUrl: chemin vide ou null");
            return null;
        }
        String[] parts = path.split("/", 2);
        if (parts.length < 2) {
            System.out.println("buildPresignedUrl: chemin MinIO invalide : " + path);
            throw new IllegalArgumentException("Le chemin MinIO est invalide : " + path);
        }
        String url = minioClient.getPresignedObjectUrl(
                GetPresignedObjectUrlArgs.builder()
                        .method(Method.GET)
                        .bucket(parts[0])
                        .object(parts[1])
                        .expiry(15, TimeUnit.MINUTES)
                        .build()
        );
        return url;
    }

    private ValeurPieceWithUrlDTO toDtoWithUrls(ValeursPiece entite) {
        try {
            String avantUrl  = buildPresignedUrl(entite.getFaceAvant());
            String arriereUrl = buildPresignedUrl(entite.getFaceArriere());
            String photoUrl = buildPresignedUrl(entite.getPhoto());
            return ValeurPieceWithUrlDTO.builder()
                    .id(entite.getId())
                    .nom(entite.getNom())
                    .typePiece(entite.getTypePiece())
                    .lieuDelivrance(entite.getLieuDelivrance())
                    .autorite(entite.getAutorite())
                    .dateDelivrance(entite.getDateDelivrance())
                    .dateExpiration(entite.getDateExpiration())
                    .dateUpload(entite.getDateUpload())
                    .clientId(entite.getClientId())
                    .faceAvantUrl(avantUrl)
                    .faceArriereUrl(arriereUrl)
                    .photoClientUrl(photoUrl)
                    .build();
        } catch (Exception e) {
            System.err.println("Erreur génération URL MinIO : " + e.getMessage());
            throw new RuntimeException("Erreur génération URL MinIO", e);
        }
    }


    @Override
    public List<ValeurPieceWithUrlDTO> recupererPieceCLient(Long clientId) {
        List<ValeursPiece> entities = repo.findByClientId(clientId);
        return entities.stream()
                .map(this::toDtoWithUrls)
                .collect(Collectors.toList());
    }


    @Override
    public List<ValeurPieceWithUrlDTO> recupererPieceClientParType(Long clientId, TypePiece typePiece) {
        // 1) On récupère bien des entités ValeursPiece
        List<ValeursPiece> entities = repo.findByClientIdAndTypePiece(clientId, typePiece);

        // 2) On transforme chaque entité en DTO avec URL
        return entities.stream()
                .map(this::toDtoWithUrls)         // this::toDtoWithUrls attend un ValeursPiece
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void remplacerPieceExpireeEtAjouterNouvelle(Long clientId, TypePiece typePiece, ValeurPieceDTO nouvellePiece) throws Exception {
        List<ValeursPiece> anciennes = repo.findByClientIdAndTypePiece(clientId, typePiece);
        LocalDate today = LocalDate.now();
        for (ValeursPiece piece : anciennes) {
            if (piece.getDateExpiration() != null && piece.getDateExpiration().isBefore(today)) {
                deleteMinioFile(piece.getFaceAvant());
                deleteMinioFile(piece.getFaceArriere());
                deleteMinioFile(piece.getPhoto());
                repo.delete(piece);
            }
        }
        uploadDocuments(
                typePiece,
                nouvellePiece.getFaceAvantFiles(),
                nouvellePiece.getFaceArriereFiles(),
                nouvellePiece
        );
    }


    @Override
    public boolean toutesPiecesValides(Long clientId) {
        List<ValeursPiece> pieces = repo.findByClientId(clientId);
        LocalDate today = LocalDate.now();
        return pieces.stream()
                .allMatch(p -> p.getDateExpiration() != null && !p.getDateExpiration().isBefore(today));
    }



    private void ensureBucketExists(String bucket) throws Exception {
        if (!minioClient.bucketExists(BucketExistsArgs.builder().bucket(bucket).build())) {
            minioClient.makeBucket(MakeBucketArgs.builder().bucket(bucket).build());
        }
    }

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) throw new IllegalArgumentException("Fichier manquant");
        String type = file.getContentType();
        if (!List.of("image/jpeg", "image/png", "application/pdf").contains(type)) {
            throw new IllegalArgumentException("Type de fichier interdit : " + type);
        }
        if (file.getSize() > 25 * 1024 * 1024) {
            throw new IllegalArgumentException("Fichier trop volumineux (>25MB)");
        }
    }

    private void uploadToMinio(String bucket, String key, MultipartFile file) throws Exception {
        minioClient.putObject(PutObjectArgs.builder()
                .bucket(bucket)
                .object(key)
                .stream(file.getInputStream(), file.getSize(), -1)
                .contentType(file.getContentType())
                .build());
    }

    private String generateMinioKey(String position, MultipartFile file) {
        return UUID.randomUUID() + "_" + position + "_" + file.getOriginalFilename().replaceAll("\\s+", "_");
    }
    private void deleteMinioFile(String path) {
        if (path == null) return;
        String[] parts = path.split("/", 2);
        if (parts.length < 2) return;
        try {
            minioClient.removeObject(RemoveObjectArgs.builder()
                    .bucket(parts[0])
                    .object(parts[1])
                    .build());
        } catch (Exception e) {
            System.err.println("Erreur suppression fichier MinIO: " + path + " - " + e.getMessage());
        }
    }

@Override
public void remplacerEtMettreAJourPiece(Long clientId, TypePiece typePiece, ValeurPieceDTO nouvellePiece) throws Exception {
        // 1. Récupérer la pièce existante du client pour ce type
        List<ValeursPiece> pieces = repo.findByClientIdAndTypePiece(clientId, typePiece);
        if (pieces.isEmpty()) {
            throw new IllegalArgumentException("Aucune pièce trouvée pour ce client et ce type.");
        }
        uploadDocuments(
                typePiece,
                nouvellePiece.getFaceAvantFiles(),
                nouvellePiece.getFaceArriereFiles(),
                nouvellePiece
        );
        ValeursPiece piece = pieces.get(0); // Si plusieurs, tu peux adapter (prendre la plus récente, etc.)

        // 2. Supprimer l'ancien fichier dans MinIO (faceAvant, faceArriere, photo)
        deleteMinioFile(piece.getFaceAvant());
        deleteMinioFile(piece.getFaceArriere());
        repo.deleteAllById(Collections.singleton(clientId));

        // 3. Uploader les nouveaux fichiers et mettre à jour les chemins
        String pieceBucket = typePiece.name().toLowerCase();
        ensureBucketExists(pieceBucket);

        // Face avant
        String keyAvant = null;
        if (nouvellePiece.getFaceAvantFiles() != null && nouvellePiece.getFaceAvantFiles().length > 0) {
            MultipartFile avantFile = nouvellePiece.getFaceAvantFiles()[0];
            validateFile(avantFile);
            keyAvant = generateMinioKey("avant", avantFile);
            uploadToMinio(pieceBucket, keyAvant, avantFile);
            piece.setFaceAvant(pieceBucket + "/" + keyAvant);
        }

        // Face arrière (optionnelle)
        if (nouvellePiece.getFaceArriereFiles() != null && nouvellePiece.getFaceArriereFiles().length > 0) {
            MultipartFile arriereFile = nouvellePiece.getFaceArriereFiles()[0];
            validateFile(arriereFile);
            String keyArriere = generateMinioKey("arriere", arriereFile);
            uploadToMinio(pieceBucket, keyArriere, arriereFile);
            piece.setFaceArriere(pieceBucket + "/" + keyArriere);
        } else {
            piece.setFaceArriere(null);
        }

        // Photo client (optionnelle)
        if (nouvellePiece.getPhotoClient() != null && !nouvellePiece.getPhotoClient().isEmpty()) {
            String photoBucket = "photo";
            ensureBucketExists(photoBucket);
            MultipartFile photoFile = nouvellePiece.getPhotoClient();
            validateFile(photoFile);
            String keyPhoto = "photo_client_" + clientId + "_" + UUID.randomUUID() + "_" + photoFile.getOriginalFilename().replaceAll("\\s+", "_");
            uploadToMinio(photoBucket, keyPhoto, photoFile);
            piece.setPhoto(photoBucket + "/" + keyPhoto);
        } else {
            piece.setPhoto(null);
        }

        // 4. Mettre à jour les autres attributs
        piece.setLieuDelivrance(nouvellePiece.getLieuDelivrance());
        piece.setAutorite(nouvellePiece.getAutorite());
        piece.setDateDelivrance(nouvellePiece.getDateDelivrance());
        piece.setDateExpiration(nouvellePiece.getDateExpiration());
        piece.setDateUpload(LocalDate.now());

        // 5. Sauvegarder la pièce mise à jour
        repo.save(piece);
    }



}
