import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-onlaunch',
  templateUrl: './onlaunch.component.html',
  styleUrls: ['./onlaunch.component.css']
})
export class OnlaunchComponent {
  timeToWait: number = 5000; // Time in milliseconds (5s)

  constructor(private router: Router) { }

  ngOnInit(): void {
    setTimeout(() => {
      document.querySelector('.welcome-container')?.classList.add('fade-out');
      setTimeout(() => {
        this.router.navigate(['/Login']); // Redirect after fade effect
      }, 1000); // Delay for fade effect
    }, this.timeToWait);
  }
}

