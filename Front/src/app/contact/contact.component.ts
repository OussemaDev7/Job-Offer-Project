import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Candidate } from '../Entities/Candidate.Entities';
import { CrudService } from '../service/crud.service';
import { Contact } from '../Entities/Contact.Entities';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  messageCommande = ""
  ContactForm: FormGroup

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Contact()

  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(4)]),
      phoneNumber: new FormControl('', [
        Validators.required,]),
      email: new FormControl('', [
        Validators.required,
        Validators.email]),
      subject: new FormControl('', [
        Validators.required,]),
      message: new FormControl('', [
        Validators.required,])
    }
    this.ContactForm = this.fb.group(formControls)
  }
  get name() { return this.ContactForm.get('name'); }
  get phoneNumber() { return this.ContactForm.get('phoneNumber'); }
  get email() { return this.ContactForm.get('email'); }
  get subject() { return this.ContactForm.get('subject'); }
  get message() { return this.ContactForm.get('message'); }


  addNewContact() {
    let data = this.ContactForm.value;
    console.log(data);
    let contact = new Contact(
      undefined, data.name, data.phoneNumber, data.email, data.subject, data.message);
    console.log(contact);

    if (
      data.name == 0 ||
      data.phoneNumber == 0 ||
      data.email == 0 ||
      data.subject == 0 ||
      data.message == 0
    ) {
      this.messageCommande = `<div class="alert alert-danger" phoneNumber="alert">
      remplir votre champ 
    </div>`

    } else {
      this.services.addcontact(contact).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" phoneNumber="alert">
        avec success
      </div>`

          this.router.navigate(['/home']).then(() => { window.location.reload() })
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
