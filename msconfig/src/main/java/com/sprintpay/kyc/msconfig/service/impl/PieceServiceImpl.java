package com.sprintpay.kyc.msconfig.service.impl;

import com.sprintpay.kyc.msconfig.model.NatureClient;
import com.sprintpay.kyc.msconfig.model.Piece;
import com.sprintpay.kyc.msconfig.repository.NatureClientRepository;
import com.sprintpay.kyc.msconfig.repository.PieceRepository;
import com.sprintpay.kyc.msconfig.service.PieceService;
import com.sprintpay.kyc.msconfig.service.dto.PieceDTO;
import com.sprintpay.kyc.msconfig.service.mapper.PieceMapper;
import com.sprintpay.kyc.msconfig.web.error.PieceException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PieceServiceImpl implements PieceService {

    private final PieceRepository pieceRepository;
    private final NatureClientRepository natureClientRepository;
    private final PieceMapper pieceMapper;


    @Override
    public PieceDTO creerPiece(PieceDTO pieceDTO) {
        if (pieceDTO.getNatureClient() == null || pieceDTO.getNatureClient().getId() == 0) {
            throw new RuntimeException("NatureClient non valide");
        }

        NatureClient existingNatureClient = natureClientRepository.findById(pieceDTO.getNatureClient().getId())
                .orElseThrow(() -> new RuntimeException("NatureClient non trouvé"));

        Piece piece = new Piece();
        piece.setNom(pieceDTO.getNom());
        piece.setDateExpiration(pieceDTO.getDateExpiration());
        piece.setNatureClient(existingNatureClient);

        Piece savedPiece = pieceRepository.save(piece);

        return pieceMapper.apply(savedPiece);
    }

    @Override
    public void supprimerPiece(Long id) {
        if (!pieceRepository.existsById(id)) {
            throw new PieceException(id);
        }
        pieceRepository.deleteById(id);
    }

    @Override
    public List<PieceDTO> listPiece() {
        List<Piece> pieces = pieceRepository.findAll();
        return pieces.stream()
                .map(pieceMapper::apply)
                .collect(Collectors.toList());
    }

    @Override
    public PieceDTO modifierPiece(Long id, PieceDTO pieceDTO) {
        Piece piece = pieceRepository.findById(id)
                .orElseThrow(() -> new PieceException(id));

        NatureClient existingNatureClient = natureClientRepository.findById(pieceDTO.getNatureClient().getId())
                .orElseThrow(() -> new RuntimeException("NatureClient non trouvé"));

        piece.setNom(pieceDTO.getNom());
        piece.setDateExpiration(pieceDTO.getDateExpiration());
        piece.setNatureClient(existingNatureClient);

        Piece updatedPiece = pieceRepository.save(piece);

        return pieceMapper.apply(updatedPiece);
    }

    @Override
    public PieceDTO afficherPiece(Long id) {
        Optional<Piece> piece = pieceRepository.findById(id);
        if (piece.isEmpty()) {
            throw new PieceException(id);}
            return pieceMapper.apply(piece.get());
        }

}
