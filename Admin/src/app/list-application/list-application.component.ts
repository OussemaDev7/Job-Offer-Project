import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
declare var bootstrap: any; 

@Component({
  selector: 'app-list-application',
  templateUrl: './list-application.component.html',
  styleUrls: ['./list-application.component.css']
})
export class ListApplicationComponent {
  listApplication: any[]
  categories: string[] = ['id', 'candidate.firstName', 'candidate.lastName', 'offer.socName', 'offer.description']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'asc'; // Default sorting order
  role: string;
  constructor(private service: CrudService, private router: Router) { }
  ngOnInit(): void {
    this.service.getApplication().subscribe(app => {
      this.listApplication = app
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
    console.log('List Application:', this.listApplication);
    if (!this.selectedCategory) return;

    this.listApplication.sort((a, b) => {
        const aValue = this.getNestedValue(a, this.selectedCategory);
        const bValue = this.getNestedValue(b, this.selectedCategory);

        if (typeof aValue === 'number' && typeof bValue === 'number') {
            return this.sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
        } else if (typeof aValue === 'string' && typeof bValue === 'string') {
            return this.sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        }
        return 0;
    });
}

/**
 * Helper function to get nested values dynamically
 */
getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, key) => acc && acc[key], obj);
}



selectedCV: string | null = null;

openCV(cv: string) {
  this.selectedCV = cv;
  const modal = new bootstrap.Modal(document.getElementById('cvModal'));
  modal.show();
}
}
