package com.projet.JobOffer.Repository;

import com.projet.JobOffer.Entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CandidateRepository extends JpaRepository<Candidate,Long> {

    Candidate findCandidateByEmail(String email);

    boolean existsByEmail(String email);

    Candidate findByEmail(String email);
}
