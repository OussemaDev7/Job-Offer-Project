package com.projet.JobOffer.Service;

import com.projet.JobOffer.Entity.Contact;

import java.util.List;
import java.util.Optional;

public interface ContactService {
    Contact AddContact(Contact contact);
    List<Contact> ShowContact();
    void DeleteContact(Long id);
}
