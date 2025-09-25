import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-my-application',
  templateUrl: './my-application.component.html',
  styleUrls: ['./my-application.component.css']
})
export class MyApplicationComponent {
  listApplication: any = []
  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.service.getAllApplicationbyCandidatId().subscribe((data: any) => {
      console.log(data)
      this.listApplication = data;
    })
  }
}
