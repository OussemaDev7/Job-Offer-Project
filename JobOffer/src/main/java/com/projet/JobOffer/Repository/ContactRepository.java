package com.projet.JobOffer.Repository;

import com.projet.JobOffer.Entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository extends JpaRepository<Contact,Long> {
}
