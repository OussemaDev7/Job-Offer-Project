import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Offer } from '../Entities/Offer.Entities';

@Component({
  selector: 'app-add-offers',
  templateUrl: './add-offers.component.html',
  styleUrls: ['./add-offers.component.css']
})
export class AddOffersComponent {
  imgURL : any
  messageCommande = ""
  offerForm: FormGroup

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Offer()
  public message!: string;
  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      socName: new FormControl('', [
        Validators.required,
        Validators.minLength(4)]),
      description: new FormControl('', [
        Validators.required,]),
      experience: new FormControl('', [
        Validators.required,]),
      salary: new FormControl('', [
        Validators.required,]),
      address: new FormControl('', [
        Validators.required,]),
      city: new FormControl('', [
        Validators.required,]),
      specialty: new FormControl('', [
        Validators.required,]),
      image: new FormControl('', [
          Validators.required,])
    }
    this.offerForm = this.fb.group(formControls)
  }
  get socName() { return this.offerForm.get('socName'); }
  get description() { return this.offerForm.get('description'); }
  get experience() { return this.offerForm.get('experience'); }
  get salary() { return this.offerForm.get('salary'); }
  get address() { return this.offerForm.get('address'); }
  get city() { return this.offerForm.get('city'); }
  get specialty() { return this.offerForm.get('specialty'); }
  get image() { return this.offerForm.get('image'); }

  addNewOffer() {
    let data = this.offerForm.value;
    console.log(data);
    let offer = new Offer(
      undefined, data.socName, data.description, data.experience, data.salary, data.address, data.city , data.specialty , this.imgURL);
    console.log(offer);

    if (
      data.socName == 0 ||
      data.description == 0 ||
      data.experience == 0 ||
      data.salary == 0 ||
      data.address == 0 ||
      data.city == 0 ||
      data.specialty == 0 ||
      data.image == 0
    ) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">
        Fill the form please 
      </div>`

    } else {
      this.services.addoffer(offer).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
          Offer added with success
        </div>`

          this.router.navigate(['/ListOffer']).then(() => { window.location.reload() })
            ;
        },
        err => {
          this.messageCommande = `<div class="alert alert-warning" role="alert">
          Email already in use!!! 
        </div>`

        })
      setTimeout(() => {
        this.messageCommande = ""
      }, 3000);

    }
    
  }
  onSelectFile(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.userFile = file;
  

      var mimeType = event.target.files[0].type;
      if (mimeType.match(/image\/*/) == null) {
        this.message = 'Only images are supported.';
        return;
      }

      var reader = new FileReader();

      this.imagePath = file;
      reader.readAsDataURL(file);
      reader.onload = (_event) => {
        this.imgURL = reader.result;
      }
    }
  }

  




  ngOnInit(): void {
  }
}
