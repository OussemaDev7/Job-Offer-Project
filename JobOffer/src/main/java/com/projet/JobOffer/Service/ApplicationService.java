package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Application;
import com.projet.JobOffer.Entity.ApplicationRq;

import java.util.List;

public interface ApplicationService {
    Application addApplication(ApplicationRq applicationRq);
    List<Application> listApplication();
    List<Application> GetOfferByCandidate(Long id);
}
