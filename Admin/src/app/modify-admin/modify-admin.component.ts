import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Admin } from '../Entities/Admin.Entities';

@Component({
  selector: 'app-modify-admin',
  templateUrl: './modify-admin.component.html',
  styleUrls: ['./modify-admin.component.css']
})
export class ModifyAdminComponent {
  messageCommande = ""
  adminForm: FormGroup
  pageTitle: string = 'Edit Admin';

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Admin()
  public message!: string;
  id: number;
  constructor(private services: CrudService, private router: Router, private fb: FormBuilder , private route:ActivatedRoute) {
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




  ngOnInit(): void {
    let idEvent = this.route.snapshot.params['id'];
    this.id = idEvent;
    this.pageTitle = `Edit Admin Number ${this.id}`;
    this.services.findAdminById(idEvent).subscribe((result) => {
      let event = result;
      console.log(event);
      this.adminForm.patchValue({
        firstName: event.firstName,
        lastName: event.lastName,
        email: event.email,
        password: event.password,
        role: event.role,
      });
    });
  }
  updateAdmin() {
    let data = this.adminForm.value;
    let admin = new Admin(
      this.id,
      data.firstName,
      data.lastName,
      data.email,
      data.password,
      data.role
     );
    console.log(admin);
    console.log(data);
    this.services.updateAdmin(this.id, admin).subscribe((res) => {
      console.log(res);
      this.router.navigate(['/ListAdmin'])
    });
  }
}
