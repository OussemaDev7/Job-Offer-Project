package com.projet.JobOffer.Restcontoller;

import com.projet.JobOffer.Entity.Offer;
import com.projet.JobOffer.Service.OfferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@RestController
@RequestMapping(value = "/offer")
@CrossOrigin("*")

public class OfferRestController {
    @Autowired
    OfferService offerService;

    @RequestMapping(method = RequestMethod.POST )
    public Offer AddOffer (@RequestBody Offer offer){
        return offerService.AddOffer(offer);
    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Offer> ShowOffer(){
        return offerService.ShowOffer();
    }


    @RequestMapping(value = "/{id}" , method = RequestMethod.GET)
    public Optional<Offer> getOfferById(@PathVariable("id") Long id){

        Optional<Offer> offer = offerService.ShowOfferById(id);
        return offer;
    }

    @RequestMapping(value = "/{id}" ,method = RequestMethod.PUT)
    public Offer ModifyOffer(@PathVariable("id")Long id, @RequestBody Offer offer){
        Offer newOffer = offerService.ModifyOffer(offer);
        return newOffer;
    }

}