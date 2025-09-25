package com.projet.JobOffer.Restcontoller;

import com.projet.JobOffer.Entity.Contact;
import com.projet.JobOffer.Service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping(value = "/contact")
@CrossOrigin("*")

public class ContactRestController {
    @Autowired
    ContactService contactService;

    @RequestMapping(method = RequestMethod.POST )
    public Contact AddContact (@RequestBody Contact contact){
        return contactService.AddContact(contact);
    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Contact> ShowContact(){
        return contactService.ShowContact();
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE )
    public void DeleteContact(@PathVariable("id") Long id){
        contactService.DeleteContact(id);
    }

}