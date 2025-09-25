import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Candidate } from '../Entities/Candidate.Entities';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  messageCommande = ""
  candidateForm: FormGroup

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Candidate()
  public message!: string;
  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      firstName: new FormControl('', [
        Validators.required,
        Validators.minLength(4)]),
      lastName: new FormControl('', [
        Validators.required,]),
      email: new FormControl('', [
        Validators.required,
        Validators.email]),
      password: new FormControl('', [
        Validators.required,]),
      phoneNumber: new FormControl('', [
        Validators.required,]),
      address: new FormControl('', [
        Validators.required])
    }
    this.candidateForm = this.fb.group(formControls)
  }
  get firstName() { return this.candidateForm.get('firstName'); }
  get lastName() { return this.candidateForm.get('lastName'); }
  get email() { return this.candidateForm.get('email'); }
  get password() { return this.candidateForm.get('password'); }
  get phoneNumber() { return this.candidateForm.get('phoneNumber'); }
  get address() { return this.candidateForm.get('address'); }

  addNewCandidate() {
    let data = this.candidateForm.value;
    console.log(data);
    let candidate = new Candidate(
      undefined, data.firstName, data.lastName, data.email, data.password, data.phoneNumber, data.address);
    console.log(candidate);

    if (
      data.firstName == 0 ||
      data.lastName == 0 ||
      data.email == 0 ||
      data.password == 0 ||
      data.phoneNumber == 0 ||
      data.address == 0
    ) {
      this.messageCommande = `<div class="alert alert-danger" phoneNumber="alert">
      remplir votre champ 
    </div>`

    } else {
      this.services.addCandidate(candidate).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" phoneNumber="alert">
        avec success
      </div>`

          this.router.navigate(['']).then(() => { window.location.reload() })
            ;
        },
        err => {
          this.messageCommande = `<div class="alert alert-warning" phoneNumber="alert">
        EMAIL EXISTE deja!!!! 
      </div>`

        })
      setTimeout(() => {
        this.messageCommande = ""
      }, 3000);

    }
  }



  ngOnInit(): void {
  }
}
