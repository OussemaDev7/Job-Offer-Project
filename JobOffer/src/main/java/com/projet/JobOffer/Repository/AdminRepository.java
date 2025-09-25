package com.projet.JobOffer.Repository;
import com.projet.JobOffer.Entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin,Long> {

    boolean existsByEmail(String email);

    Admin findAdminByEmail(String email);
}