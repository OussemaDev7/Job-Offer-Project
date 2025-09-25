import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Admin } from '../Entities/Admin.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-add-admin',
  templateUrl: './add-admin.component.html',
  styleUrls: ['./add-admin.component.css']
})
export class AddAdminComponent {
  messageCommande = ""
  adminForm: FormGroup

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Admin()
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
      role: new FormControl('', [
        Validators.required,])
    }
    this.adminForm = this.fb.group(formControls)
  }
  get firstName() { return this.adminForm.get('firstName'); }
  get lastName() { return this.adminForm.get('lastName'); }
  get email() { return this.adminForm.get('email'); }
  get password() { return this.adminForm.get('password'); }
  get role() { return this.adminForm.get('role'); }

  addNewAdmin() {
    let data = this.adminForm.value;
    console.log(data);
    let admin = new Admin(
      undefined, data.firstName, data.lastName, data.email, data.password, data.role);
    console.log(admin);

    if (
      data.firstName == 0 ||
      data.lastName == 0 ||
      data.email == 0 ||
      data.password == 0 ||
      data.role == 0
    ) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">
      Fill the form please 
    </div>`

    } else {
      this.services.addadmin(admin).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
        Admin added with success
      </div>`

          this.router.navigate(['/ListAdmin']).then(() => { window.location.reload() })
            ;
        },
        err => {
          this.messageCommande = `<div class="alert alert-warning" role="alert">
        Email already in use !! 
      </div>`

        })
      setTimeout(() => {
        this.messageCommande = ""
      }, 5000);

    }
  }



  ngOnInit(): void {
  }
}
