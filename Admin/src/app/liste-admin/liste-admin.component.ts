import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Admin } from '../Entities/Admin.Entities';
import { CrudService } from '../service/crud.service';
declare var bootstrap: any; // Ensure Bootstrap modal support
@Component({
  selector: 'app-liste-admin',
  templateUrl: './liste-admin.component.html',
  styleUrls: ['./liste-admin.component.css']
})
export class ListeAdminComponent {
  listeAdmin: Admin[]
  categories: string[] = ['id', 'firstName', 'lastName', 'email']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'asc'; // Default sorting order
  selectedAdmin: any = null;
  role: string;


  constructor(private service: CrudService, private router: Router) { }
  ngOnInit(): void {
    this.service.getAdmin().subscribe(admin => {
      this.listeAdmin = admin
    })
    this.role=localStorage.getItem("role")as string;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  toggleSortOrder() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }

  applyFilter() {
    if (!this.selectedCategory) return;

    this.listeAdmin.sort((a, b) => {
      const aValue = (a as any)[this.selectedCategory];
      const bValue = (b as any)[this.selectedCategory];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return this.sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      } else if (typeof aValue === 'string' && typeof bValue === 'string') {
        return this.sortOrder === 'desc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return 0;
    });
  }
  openDeleteModal(admin: any) {
    this.selectedAdmin = admin;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
  }

  confirmDelete() {
    if (this.selectedAdmin) {
      this.service.onDeleteAdmin(this.selectedAdmin.id).subscribe(() => {
        // Hide the modal
        bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
        
        // Show the success toast
        this.showSuccessToast("Admin deleted successfully!");
        
        // Update your local listeAdmin list instead of reloading the page
        this.listeAdmin = this.listeAdmin.filter(admin => admin.id !== this.selectedAdmin.id);
        this.selectedAdmin = null;
      });
    }
  }
  
  showSuccessToast(message: string) {
    const toastElement = document.getElementById("successToast");
    if (toastElement) {
      const toast = new bootstrap.Toast(toastElement);
      (document.querySelector("#successToast .toast-body") as HTMLElement).innerText = message;
      toast.show();
    }
  }



}
