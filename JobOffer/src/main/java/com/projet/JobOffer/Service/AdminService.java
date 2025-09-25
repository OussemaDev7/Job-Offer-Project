package com.projet.JobOffer.Service;
import com.projet.JobOffer.Entity.Admin;
import java.util.Optional;
import java.util.List;

public interface AdminService {
    Admin AddAdmin(Admin admin);
    Admin ModifyAdmin(Admin admin);
    List<Admin> ShowAdmin();
    Optional<Admin> ShowAdminById(Long id);
    void DeleteAdmin(Long id);

}
