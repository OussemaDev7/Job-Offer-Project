import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Offer } from '../Entities/Offer.Entities';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  listOffer:Offer[];
  totalOffers: number = 0;
  offersBySpecialty: { [key: string]: number } = {};
  IsloggedIn: boolean;
  constructor(private service: CrudService, private router: Router) { }
  ngOnInit(): void {
    this.service.getOffer().subscribe(offer => {
      this.listOffer = offer.sort((a, b) => b.id - a.id).slice(0,4);
      this.totalOffers = offer.length;
      let specialtyCounts: { [key: string]: number } = {};
      offer.forEach(o => specialtyCounts[o.specialty] = (specialtyCounts[o.specialty] || 0) + 1);
      this.offersBySpecialty = this.getTopEntries(specialtyCounts, 6);
    });
    this.IsloggedIn=this.service.isLoggedIn();  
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
  apply(event:any){
  
    this.router.navigate(["/Application/"+event]).then(()=>{
     window.location.reload()
    });
  }

}
