package com.projet.JobOffer.Entity;

import jakarta.persistence.*;

@Entity
public class Application {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  Long id;
    @ManyToOne
    private Candidate candidate;
    @ManyToOne
    Offer offer;
    @Column(columnDefinition = "LONGTEXT")
    @Lob
    private String cv;


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Candidate getCandidate() {
        return candidate;
    }

    public void setCandidate(Candidate candidate) {
        this.candidate = candidate;
    }

    public Offer getOffer() {
        return offer;
    }

    public void setOffer(Offer offer) {
        this.offer = offer;
    }

    public String getCv() {
        return cv;
    }

    public void setCv(String cv) {
        this.cv = cv;
    }

    public Application(Offer offer, Candidate candidate, String cv) {
        this.offer = offer;
        this.candidate = candidate;
        this.cv = cv;
    }

    public Application() {
    }
}
