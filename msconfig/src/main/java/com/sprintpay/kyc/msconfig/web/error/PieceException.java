package com.sprintpay.kyc.msconfig.web.error;

public class PieceException extends RuntimeException {
    public PieceException(Long id) {
        super("Piece non trouvée avec l'ID: " + id);
    }
}

