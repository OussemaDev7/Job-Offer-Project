import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Offer } from '../Entities/Offer.Entities';

@Component({
  selector: 'app-modify-offer',
  templateUrl: './modify-offer.component.html',
  styleUrls: ['./modify-offer.component.css']
})
export class ModifyOfferComponent {
  imgURL: any
  messageCommande = ""
  offerForm: FormGroup
  pageTitle: string = 'Edit Offer';

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Offer()
  public message!: string;
  id: number;
  constructor(private services: CrudService, private router: Router, private fb: FormBuilder, private route: ActivatedRoute) {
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

  ngOnInit(): void {
    let idEvent = this.route.snapshot.params['id'];
    this.id = idEvent;
    this.pageTitle = `Edit Offer Number ${this.id}`;
    this.services.findOfferById(idEvent).subscribe((result) => {
      let event = result;
      console.log(event);
      this.offerForm.patchValue({
        socName: event.socName,
        description: event.description,
        experience: event.experience,
        salary: event.salary,
        address: event.address,
        city: event.city,
        specialty: event.specialty,
        image: event.image
      });
    });
  }
  updateoffer() {
    let data = this.offerForm.value;
    let offer = new Offer(
      this.id,
      data.socName,
      data.description,
      data.experience,
      data.salary,
      data.address,
      data.city,
      data.specialty,
      this.imgURL
    );
    console.log(offer);
    console.log(data);
    this.services.updateOffer(this.id, offer).subscribe((res) => {
      console.log(res);
      this.router.navigate(['/ListOffer'])
    });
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
}
