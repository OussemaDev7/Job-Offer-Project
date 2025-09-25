package com.projet.JobOffer.Repository;

import com.projet.JobOffer.Entity.Offer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OfferRepository extends JpaRepository<Offer,Long> {
}
