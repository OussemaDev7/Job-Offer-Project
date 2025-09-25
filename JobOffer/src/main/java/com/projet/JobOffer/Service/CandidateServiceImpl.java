package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Candidate;
import com.projet.JobOffer.Entity.ConfirmationToken;
import com.projet.JobOffer.Repository.CandidateRepository;
import com.projet.JobOffer.Repository.ConfirmationTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;


import java.util.List;
import java.util.Optional;
@Service
public class CandidateServiceImpl implements CandidateService{
    private BCryptPasswordEncoder bCryptPasswordEncoder = new BCryptPasswordEncoder();

    @Autowired
    CandidateRepository candidateRepository;

    @Autowired
    ConfirmationTokenRepository confirmationTokenRepository;

    @Autowired
    EmailService emailService;

    @Override
    public ResponseEntity<Object> AddCandidate(Candidate candidate) {
        Candidate existingUser = candidateRepository.findByEmail(candidate.getEmail());
        if (existingUser!=null) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        candidate.setPassword(this.bCryptPasswordEncoder.encode(candidate.getPassword()));
        candidateRepository.save(candidate);
        ConfirmationToken confirmationToken = new ConfirmationToken(candidate);

        confirmationTokenRepository.save(confirmationToken);

        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(candidate.getEmail());
        mailMessage.setSubject("Complete Registration!");
        mailMessage.setText("To confirm your account, please click here : "
                +"http://localhost:8081/api/candidate/confirm-account?token="+confirmationToken.getConfirmationToken());
        emailService.sendEmail(mailMessage);

        System.out.println("Confirmation Token: " + confirmationToken.getConfirmationToken());

        return ResponseEntity.ok("Verify email by the link sent on your email address");
    }




    @Override
    public ResponseEntity<?> ConfirmEmail(String confirmationToken) {

        ConfirmationToken token = confirmationTokenRepository.findByConfirmationToken(confirmationToken);

        if(token != null)
        {
            Candidate candidate = candidateRepository.findByEmail(token.getClient().getEmail());
            System.out.println("email from token " +token.getClient().getEmail());
            candidate.setState(true);
            candidateRepository.save(candidate);
            return ResponseEntity.ok("Email verified successfully! "+"http://localhost:4200/login");
        }else {
            return ResponseEntity.badRequest().body("Error: Couldn't verify email");}
    }


    @Override
    public Candidate ModifyCandidate(Candidate candidate) {
        return candidateRepository.save(candidate);
    }

    @Override
    public List<Candidate> ShowCandidate() {
        return candidateRepository.findAll();
    }

    @Override
    public Optional<Candidate> ShowCandidateById(Long id) {
        return candidateRepository.findById(id);
    }

    @Override
    public void DeleteCandidate(Long id) {
        candidateRepository.deleteById(id);
    }
}
