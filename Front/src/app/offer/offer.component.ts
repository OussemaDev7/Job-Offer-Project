import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Offer } from '../Entities/Offer.Entities';

@Component({
  selector: 'app-offer',
  templateUrl: './offer.component.html',
  styleUrls: ['./offer.component.css']
})
export class OfferComponent implements OnInit {
  IsloggedIn: boolean;
  listOffer: Offer[] = [];
  currentDate: string;

  // Pagination variables
  currentPage: number = 1;
  pageSize: number = 8;
  totalPages: number = 0;
  pages: number[] = [];

  // Search variables
  // 'searchField' determines which property of an offer to search in (e.g., 'id', 'socName', etc.)
  searchField: string = 'socName';
  // 'searchTerm' is the text entered by the user
  searchTerm: string = '';

  constructor(private service: CrudService, private router: Router) {
    this.currentDate = this.getFormattedDate();
  }

  ngOnInit(): void {
    this.service.getOffer().subscribe((offers: Offer[]) => {
      this.listOffer = offers;
      this.calculatePagination();
    });
    this.IsloggedIn = this.service.isLoggedIn();
  }

  // Format the current date
  getFormattedDate(): string {
    const today = new Date();
    return today.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  // Return offers filtered by the search term in the chosen field.
  get filteredOffers(): Offer[] {
    if (!this.searchTerm.trim()) {
      return this.listOffer;
    }
    return this.listOffer.filter(offer => {
      const fieldValue = (offer as any)[this.searchField];
      if (fieldValue) {
        return fieldValue.toString().toLowerCase().includes(this.searchTerm.toLowerCase());
      }
      return false;
    });
  }

  // Paginate the (filtered) offers.
  get paginatedOffers(): Offer[] {
    const filtered = this.filteredOffers;
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    // Reset current page if it is greater than total pages.
    if (this.currentPage > this.totalPages) {
      this.currentPage = 1;
    }
    this.pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      this.pages.push(i);
    }
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return filtered.slice(startIndex, startIndex + this.pageSize);
  }

  calculatePagination(): void {
    const filtered = this.filteredOffers;
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      this.pages.push(i);
    }
  }

  // Navigate to a specific page.
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // When the search button is clicked, reset to page 1.
  searchOffers(): void {
    this.currentPage = 1;
    // You can also call calculatePagination() here if you wish.
  }

  // When a user clicks "Apply".
  apply(offerId: number): void {
    this.router.navigate(['/Application/' + offerId]).then(() => {
    });
  }

  
}
