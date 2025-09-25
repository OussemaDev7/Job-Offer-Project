import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  role: string;
  ngOnInit(): void {
    this.role=localStorage.getItem("role")as string;
  }
}
