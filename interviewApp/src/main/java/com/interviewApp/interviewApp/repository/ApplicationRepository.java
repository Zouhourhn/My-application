package com.interviewApp.interviewApp.repository;

import com.interviewApp.interviewApp.entities.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    @Query("select a from Application a where a.user.id = :userId")
    List<Application> findByUser(Long userId);

    @Query("select a from Application a where a.offre.id = :offerId")
    List<Application> findByOffer(Long offerId);

    @Query("select a from Application a where a.offre.id = :offerId and a.user.id= :userId")
    List<Application> findByOfferAndUser(@Param("offerId") Long offerId, @Param("userId") Long userId);

    @Query("select a from Application a where a.offre.recruteur.id = :recruteurId")
    List<Application> findByRecruteur(Long recruteurId);
}
