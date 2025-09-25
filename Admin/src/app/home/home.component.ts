import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Contact } from '../Entities/Contact.Entities';
import { Router } from '@angular/router';
import { Admin } from '../Entities/Admin.Entities';
declare var bootstrap: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  listAdmin: Admin[]
  listApplication: any[]
  listContact: Contact[] = [];
  categories: string[] = ['id', 'name', 'phoneNumber', 'email', 'subject', 'message']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'desc'; // Default sorting order (latest first)
  maxContacts: number = 5; // Display only the latest 5 contacts
  maxApps: number = 3; // Display only the latest 3 applications
  maxAdmins: number = 4; // Display only the latest 4  admins

  totalAdmins: number = 0;
  superAdminCount: number = 0;
  subAdminCount: number = 0;
  totalCandidates: number = 0;
  activeCandidates: number = 0;
  inactiveCandidates: number = 0;
  totalOffers: number = 0;
  offersBySpecialty: { [key: string]: number } = {};
  offersByCity: { [key: string]: number } = {};
  role: string;

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.role=localStorage.getItem("role")as string;
    
    this.service.getApplication().subscribe(app => {
      this.listApplication = app.sort((a, b) => b.id - a.id).slice(0, this.maxApps);
    })

    this.service.getAdmin().subscribe(admin => {
      this.listAdmin = admin.sort((a, b) => b.id - a.id).slice(0, this.maxAdmins);
    })

    this.service.getContact().subscribe(contact => {
      this.listContact = contact.sort((a, b) => b.id - a.id).slice(0, this.maxContacts);
    });

    this.service.getAdmin().subscribe(admin => {
      this.totalAdmins = admin.length;
      this.superAdminCount = admin.filter(a => a.role === "Super Admin").length;
      this.subAdminCount = admin.filter(a => a.role === "Sub Admin").length;
    });

    this.service.getCandidate().subscribe(candidate => {
      this.totalCandidates = candidate.length;
      this.activeCandidates = candidate.filter(c => c.state).length;
      this.inactiveCandidates = this.totalCandidates - this.activeCandidates;
    });

    this.service.getOffer().subscribe(offer => {
      this.totalOffers = offer.length;

      let specialtyCounts: { [key: string]: number } = {};
      offer.forEach(o => specialtyCounts[o.specialty] = (specialtyCounts[o.specialty] || 0) + 1);

      let cityCounts: { [key: string]: number } = {};
      offer.forEach(o => cityCounts[o.city] = (cityCounts[o.city] || 0) + 1);

      this.offersBySpecialty = this.getTopEntries(specialtyCounts, 5);
      this.offersByCity = this.getTopEntries(cityCounts, 5);
    });
  }


  //Contact Deleting
  DeleteContact(contact: Contact) {
    if (confirm("Voulez-vous supprimer ce message de l'admin avec l'ID " + contact.id + "?")) {
      this.service.onDeleteContact(contact.id).subscribe(() => {
        this.router.navigate(['/ListContact']).then(() => {
          window.location.reload();
        });
      });
    }
  }


  //Limiting the length of the messages displayed in the contact
  truncateMessage(message: string, maxLength: number = 68): string {
    return message.length > maxLength ? message.substring(0, maxLength) + '...' : message;
  }


  getTopEntries(obj: { [key: string]: number }, topN: number): { [key: string]: number } {
    return Object.fromEntries(
      Object.entries(obj)
        .sort(([, a], [, b]) => b - a)
        .slice(0, topN)
    );
  }



  getKeys(obj: { [key: string]: number }): string[] {
    return Object.keys(obj);
  }

  selectedCV: string | null = null;

  openCV(cv: string) {
    this.selectedCV = cv;
    const modal = new bootstrap.Modal(document.getElementById('cvModal'));
    modal.show();
  }
  
}

