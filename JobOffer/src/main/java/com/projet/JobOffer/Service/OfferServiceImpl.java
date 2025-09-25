package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Admin;
import com.projet.JobOffer.Entity.Offer;
import com.projet.JobOffer.Repository.OfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OfferServiceImpl implements OfferService{
    @Autowired
    OfferRepository offerRepository;
    @Override
    public Offer AddOffer(Offer offer) {
        return offerRepository.save(offer);
    }

    @Override
    public List<Offer> ShowOffer() {
        return offerRepository.findAll();
    }

    @Override
    public Offer ModifyOffer(Offer offer) {
        return offerRepository.save(offer) ;
    }

    @Override
    public Optional<Offer> ShowOfferById(Long id) {
        return offerRepository.findById(id);
    }


}
