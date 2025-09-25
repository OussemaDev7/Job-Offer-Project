import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  totalAdmins: number = 0;
  totalCandidates: number = 0;
  totalOffers: number = 0;
  totalApps : number = 0;

  IsloggedIn:boolean
  constructor(private service:CrudService,private router:Router){}
  ngOnInit():void{
    this.IsloggedIn=this.service.isLoggedIn();    

    this.service.getAdmin().subscribe(admin => {
      this.totalAdmins = admin.length;
    });

    this.service.getCandidate().subscribe(candidate => {
      this.totalCandidates = candidate.length;
    });

    this.service.getOffer().subscribe(offer => {
      this.totalOffers = offer.length;
    });
    this.service.getApplication().subscribe(app => {
      this.totalApps = app.length;
    });
  }
}
