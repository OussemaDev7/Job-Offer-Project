import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Candidate } from '../Entities/Candidate.Entities';
import { CrudService } from '../service/crud.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {


  messageCommande = ""
  loginForm: FormGroup
  constructor(
    private fb: FormBuilder,
    private service: CrudService,
    private router: Router
  ) {
    let formControls = {
      email: new FormControl('', [
        Validators.required,
        Validators.email

      ]),
      password: new FormControl('', [
        Validators.required,

      ])
    }

    this.loginForm = this.fb.group(formControls)
  }

  get email() { return this.loginForm.get('email') }
  get password() { return this.loginForm.get('password') }


  login() {
    let data = this.loginForm.value;
    console.log(data);
    let candidate = new Candidate(null, null, null, data.email, data.password, null, null);
    console.log(candidate);
    if (
      data.email == 0 ||
      data.password == 0
    ) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">
        Enter your informations to log in
      </div>`
    } else {

      this.service.loginCandidate(candidate).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
        avec success
      </div>`
          let token = res.token;
          localStorage.setItem("myToken", token);
          this.router.navigate(['/home']).then(() => { window.location.reload() });
        },
        err => {
          console.log(err);
          this.messageCommande = `<div class="alert alert-warning" role="alert">
            Invalid informations , Try again
          </div>`

        }
      )

    }
  }
}
