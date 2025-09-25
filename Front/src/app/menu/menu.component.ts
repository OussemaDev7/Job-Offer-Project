import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  userDetails : any
  IsloggedIn:boolean
  constructor(private service:CrudService,private router:Router){}
  ngOnInit(): void {
    this.IsloggedIn=this.service.isLoggedIn();    
    this.userDetails = this.service.getUserInfo();
  }
 
  logout(){
    console.log("logout");
    localStorage.clear()
    this.router.navigate(['/home']).then(() => {
      window.location.reload()
    })
    
  }
}
