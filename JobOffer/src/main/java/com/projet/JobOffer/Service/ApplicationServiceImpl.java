package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Application;
import com.projet.JobOffer.Entity.ApplicationRq;
import com.projet.JobOffer.Entity.Candidate;
import com.projet.JobOffer.Entity.Offer;
import com.projet.JobOffer.Repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class ApplicationServiceImpl implements ApplicationService{
    @Autowired
    OfferService offerService;
    @Autowired
    CandidateService candidateService;
    @Autowired
    ApplicationRepository applicationRepository;

    @Override
    public Application addApplication(ApplicationRq applicationRq) {
        Optional<Offer> offer = offerService.ShowOfferById(applicationRq.getIdOffer());
        Optional<Candidate> candidate = candidateService.ShowCandidateById(applicationRq.getIdCandidate());


        if (offer.isPresent() && candidate.isPresent()) {
            if(!this.applicationRepository.existsByCandidateIdAndOfferId(applicationRq.getIdCandidate(), applicationRq.getIdOffer()))
                return applicationRepository.save(new Application(offer.get(),candidate.get(),applicationRq.getCv()));
            else return null;
        }
        else
            return null;
    }

    @Override
    public List<Application> listApplication() {
        return applicationRepository.findAll();
    }

    @Override
    public List<Application> GetOfferByCandidate(Long id) {
        return applicationRepository.findByCandidateId(id);
    }

}
