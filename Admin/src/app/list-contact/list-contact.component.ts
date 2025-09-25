import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Contact } from '../Entities/Contact.Entities';
declare var bootstrap: any; // Ensure Bootstrap modal support
@Component({
  selector: 'app-list-contact',
  templateUrl: './list-contact.component.html',
  styleUrls: ['./list-contact.component.css']
})
export class ListContactComponent {
  listeContact: Contact[]
  categories: string[] = ['id', 'name', 'phoneNumber', 'email', 'subject', 'message']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'asc'; // Default sorting order
  selectedContact: any = null;
  role: string;

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.service.getContact().subscribe(contact => {
      this.listeContact = contact
    })
    this.role=localStorage.getItem("role")as string;
  }

  DeleteContact(contact: Contact) {
    if (confirm("Voulez vous supprimer ce message de admin avec l'ID " + contact.id + "?")) {

      this.service.onDeleteContact(contact.id).subscribe(() => {
        this.router.navigate(['/ListContact']).then(() => {
          window.location.reload()
        })
      })
    }
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  toggleSortOrder() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }

  applyFilter() {
    if (!this.selectedCategory) return;

    this.listeContact.sort((a, b) => {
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
    this.selectedContact = admin;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
  }

  confirmDelete() {
    if (this.selectedContact) {
      this.service.onDeleteContact(this.selectedContact.id).subscribe(() => {
        // Hide the modal
        bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
        
        // Show the success toast
        this.showSuccessToast("Contact deleted successfully!");
        
        // Update your local listeContact list instead of reloading the page
        this.listeContact = this.listeContact.filter(admin => admin.id !== this.selectedContact.id);
        this.selectedContact = null;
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
