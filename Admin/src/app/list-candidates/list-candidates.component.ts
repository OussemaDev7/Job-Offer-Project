import { Component } from '@angular/core';
import { Candidate } from '../Entities/Candidate.Entities';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-candidates',
  templateUrl: './list-candidates.component.html',
  styleUrls: ['./list-candidates.component.css']
})
export class ListCandidatesComponent {
  listeCandidate:Candidate[]
  categories: string[] = ['id' ,'firstName', 'lastName', 'email' , 'phoneNumber' , 'address']; // Available filter options
  selectedCategory: string = 'id'; // Default category
  sortOrder: string = 'asc'; // Default sorting order
  constructor(private servive:CrudService,private router:Router){}
  ngOnInit():void{
    this.servive.getCandidate().subscribe(candidate=>{
      this.listeCandidate=candidate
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

    this.listeCandidate.sort((a, b) => {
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

