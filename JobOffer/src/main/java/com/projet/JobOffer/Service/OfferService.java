package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Admin;
import com.projet.JobOffer.Entity.Offer;

import java.util.List;
import java.util.Optional;

public interface OfferService {
    Offer AddOffer(Offer offer);
    List<Offer> ShowOffer();
    Offer ModifyOffer(Offer offer) ;
    Optional<Offer> ShowOfferById(Long id);

}
