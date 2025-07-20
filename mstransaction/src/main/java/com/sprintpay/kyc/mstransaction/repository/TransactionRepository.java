package com.sprintpay.kyc.mstransaction.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.sprintpay.kyc.mstransaction.model.Transaction;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO;
import com.sprintpay.kyc.mstransaction.service.dto.TransactionStatsDTO;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long>, JpaSpecificationExecutor<Transaction> {

    // recupération des clients ayant un montant supérieur à x
    @Query("SELECT new com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO(t, SUM(t.montantTransaction)) " +
            "FROM Transaction t " +
            "GROUP BY t.expediteur " +
            "HAVING SUM(t.montantTransaction) >= :montant")
    List<TransactionCumulDTO> loadClientsWithHighAmount(@Param("montant") Long montant);

    //récupération des expediteurs ayant plusieurs (x) destinataires
    @Query("SELECT new com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO(" +
            "t, SUM(t.montantTransaction)) " +
            "FROM Transaction t " +
            "GROUP BY t.expediteur " +
            "HAVING COUNT(DISTINCT t.destinateur) >= :maxCount")
    List<TransactionCumulDTO> findExpediteursWithMoreThanNDestinateurs(@Param("maxCount") Long maxCount);

    // récupération des destinataires ayant plusieurs (x) expediteurs
    @Query("SELECT new com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO(" +
            "t, SUM(t.montantTransaction)) " +
            "FROM Transaction t " +
            "GROUP BY t.destinateur " +
            "HAVING COUNT(DISTINCT t.expediteur) >= :maxCount")
    List<TransactionCumulDTO> findDestinataireWithMoreThanNExpediteurs(@Param("maxCount") Long maxCount);

    // clients ayant un montant cumulé supérieur à (x)
    @Query("SELECT new com.sprintpay.kyc.mstransaction.service.dto.TransactionCumulDTO(" +
            "t, SUM(t.montantTransaction)) " +
            "FROM Transaction t GROUP BY t.expediteur " +
            "HAVING SUM(DISTINCT t.montantTransaction) >= :montant")
    List<TransactionCumulDTO> loadClientsWithHighCumulativeAmount(@Param("montant") Long montant);

    @Query("""
            SELECT COUNT(t.expediteur) AS count,
                   SUM(t.montantTransaction) AS sum
            FROM Transaction t
            WHERE t.expediteur = :expediteur
              AND FUNCTION('DATE', t.dateTransaction) = CURRENT_DATE
              AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForToday(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    // Statistiques mensuel par service
    @Query("""
            SELECT COUNT(t.expediteur) AS count,
                   SUM(t.montantTransaction) AS sum
            FROM Transaction t
            WHERE t.expediteur = :expediteur
              AND FUNCTION('MONTH', t.dateTransaction) = FUNCTION('MONTH', CURRENT_DATE)
              AND FUNCTION('YEAR', t.dateTransaction) = FUNCTION('YEAR', CURRENT_DATE)
              AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForMonth(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    // Statistiques annuelle par service
    @Query("""
            SELECT COUNT(t.expediteur) AS count,
                   SUM(t.montantTransaction) AS sum
            FROM Transaction t
            WHERE t.expediteur = :expediteur
              AND FUNCTION('YEAR', t.dateTransaction) = FUNCTION('YEAR', CURRENT_DATE)
              AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForYear(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    // Statistiques hebdomadaire
    @Query("""
                SELECT COUNT(t.expediteur) AS count,
                       SUM(t.montantTransaction) AS sum
                FROM Transaction t
                WHERE t.expediteur = :expediteur
                  AND FUNCTION('WEEK', t.dateTransaction) = FUNCTION('WEEK', CURRENT_DATE)
                  AND FUNCTION('YEAR', t.dateTransaction) = FUNCTION('YEAR', CURRENT_DATE)
                  AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForWeek(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    // Statistique trimestrielle
    @Query("""
                SELECT COUNT(t.expediteur) AS count,
                       SUM(t.montantTransaction) AS sum
                FROM Transaction t
                WHERE t.expediteur = :expediteur
                  AND FUNCTION('QUARTER', t.dateTransaction) = FUNCTION('QUARTER', CURRENT_DATE)
                  AND FUNCTION('YEAR', t.dateTransaction) = FUNCTION('YEAR', CURRENT_DATE)
                  AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForQuarter(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    // Statistique semestrielle
    @Query("""
                SELECT COUNT(t.expediteur) AS count,
                       SUM(t.montantTransaction) AS sum
                FROM Transaction t
                WHERE t.expediteur = :expediteur
                  AND FUNCTION('YEAR', t.dateTransaction) = FUNCTION('YEAR', CURRENT_DATE)
                  AND (
                        (FUNCTION('MONTH', CURRENT_DATE) <= 6 AND FUNCTION('MONTH', t.dateTransaction) BETWEEN 1 AND 6)
                     OR (FUNCTION('MONTH', CURRENT_DATE) > 6 AND FUNCTION('MONTH', t.dateTransaction) BETWEEN 7 AND 12)
                  )
                  AND (:typeTransaction IS NULL OR t.typeTransaction = :typeTransaction)
            """)
    TransactionStatsDTO getTransactionStatsForSemester(
            @Param("expediteur") Long expediteur,
            @Param("typeTransaction") Long typeTransaction);

    List<Transaction> findByExpediteur(Long numeroCni);

}
