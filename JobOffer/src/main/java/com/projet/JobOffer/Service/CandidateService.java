package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Candidate;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;

public interface CandidateService {
    ResponseEntity<Object> AddCandidate(Candidate candidate);
    ResponseEntity<?> ConfirmEmail(String confirmationToken);
    Candidate ModifyCandidate(Candidate candidate);
    List<Candidate> ShowCandidate();
    Optional<Candidate> ShowCandidateById(Long id);
    void DeleteCandidate(Long id);
}
