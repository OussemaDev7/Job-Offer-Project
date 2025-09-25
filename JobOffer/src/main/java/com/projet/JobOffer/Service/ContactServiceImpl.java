package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Contact;
import com.projet.JobOffer.Repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class ContactServiceImpl implements ContactService{
    @Autowired
    ContactRepository contactRepository;

    @Override
    public Contact AddContact(Contact contact) {
        return contactRepository.save(contact);
    }

    @Override
    public List<Contact> ShowContact() {
        return contactRepository.findAll();
    }

    @Override
    public void DeleteContact(Long id) {
        contactRepository.deleteById(id);
    }
}
