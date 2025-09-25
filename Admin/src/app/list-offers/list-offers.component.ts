import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Offer } from '../Entities/Offer.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-offers',
  templateUrl: './list-offers.component.html',
  styleUrls: ['./list-offers.component.css']
})
export class ListOffersComponent {
  listOffer: Offer[]
  categories: string[] = ['id', 'socName', 'description', 'experience', 'salary', 'address', 'city', 'specialty']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'asc'; // Default sorting order
  constructor(private servive: CrudService, private router: Router) { }
  ngOnInit(): void {
    this.servive.getOffer().subscribe(offer => {
      this.listOffer = offer
    })
  }
  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  toggleSortOrder() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
  }

  applyFilter() {
    if (!this.selectedCategory) return;

    this.listOffer.sort((a, b) => {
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
}
