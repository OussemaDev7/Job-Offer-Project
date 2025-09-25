package com.projet.JobOffer.Repository;

import com.projet.JobOffer.Entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    boolean existsByCandidateIdAndOfferId(Long idCandidate, Long idOffer);
    List<Application> findByCandidateId(Long id);
}
