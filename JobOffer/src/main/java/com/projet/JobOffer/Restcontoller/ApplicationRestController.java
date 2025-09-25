package com.projet.JobOffer.Restcontoller;


import com.projet.JobOffer.Entity.Application;
import com.projet.JobOffer.Entity.ApplicationRq;
import com.projet.JobOffer.Service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/application")
public class ApplicationRestController {
    @Autowired
    ApplicationService applicationService;
    @RequestMapping(method = RequestMethod.POST)
    public Application addApplication(@RequestBody ApplicationRq applicationRq){
        return (Application) applicationService.addApplication(applicationRq);
    }
    @RequestMapping("get-all-by-id-Candidate/{id}")
    public List<Application> listApplicationByCandidate(@PathVariable Long id){
        return applicationService.GetOfferByCandidate(id);
    }

    @RequestMapping(method = RequestMethod.GET )
    public List<Application> ShowApplication(){
        return applicationService.listApplication();

    }

}
