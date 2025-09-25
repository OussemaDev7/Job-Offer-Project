package com.projet.JobOffer.Restcontoller;

import com.projet.JobOffer.Entity.Candidate;
import com.projet.JobOffer.Service.CandidateService;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.beans.factory.annotation.Autowired;
import com.projet.JobOffer.Repository.CandidateRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping(value = "/candidate")
@CrossOrigin("*")

public class CandidateRestController {
    private BCryptPasswordEncoder bCryptPasswordEncoder = new BCryptPasswordEncoder();

    @Autowired
    CandidateRepository candidateRepository;

    @Autowired
    CandidateService candidateService;

    @RequestMapping(method = RequestMethod.POST )
    ResponseEntity<?> AddCandidate (@RequestBody Candidate candidate){
        return candidateService.AddCandidate(candidate);
    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Candidate> ShowCandidate(){
        return candidateService.ShowCandidate();
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE )
    public void DeleteCandidate(@PathVariable("id") Long id){
        candidateService.DeleteCandidate(id);

    }

    @RequestMapping(value = "/{id}" , method = RequestMethod.GET)
    public Optional<Candidate> getCandidateById(@PathVariable("id") Long id){

        Optional<Candidate> candidate = candidateService.ShowCandidateById(id);
        return candidate;
    }

    @RequestMapping(value = "/{id}" ,method = RequestMethod.PUT)
    public Candidate ModifyCandidate(@PathVariable("id")Long id, @RequestBody Candidate candidate){
        candidate.setPassword(this.bCryptPasswordEncoder.encode(candidate.getPassword()));
        Candidate savedUser = candidateRepository.save(candidate);

        Candidate newCandidate = candidateService.ModifyCandidate(candidate);
        return newCandidate;
    }

    @RequestMapping(value="/confirm-account", method= {RequestMethod.GET, RequestMethod.POST})
    public ResponseEntity<?> confirmUserAccount(@RequestParam("token")String confirmationToken) {
        return candidateService.ConfirmEmail(confirmationToken);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginCandidate(@RequestBody Candidate candidate) {
        System.out.println("in login-candidate"+candidate);
        HashMap<String, Object> response = new HashMap<>();

        Candidate userFromDB = candidateRepository.findCandidateByEmail(candidate.getEmail());
        System.out.println("userFromDB+candidate"+userFromDB);
        if (userFromDB == null) {
            response.put("message", "Candidate not found!");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else {
            boolean compare = this.bCryptPasswordEncoder.matches(candidate.getPassword(), userFromDB.getPassword());
            System.out.println("compare"+compare);
            if (!compare) {
                response.put("message", "Password incorrect!");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            }else
            {
                String token = Jwts.builder()
                        .claim("data", userFromDB)
                        .signWith(SignatureAlgorithm.HS256, "SECRET")
                        .compact();
                response.put("token", token);
                System.out.println("hhh");
                return ResponseEntity.status(HttpStatus.OK).body(response);
            }

        }
    }
}
