import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Candidate } from '../Entities/Candidate.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modify-candidate',
  templateUrl: './modify-candidate.component.html',
  styleUrls: ['./modify-candidate.component.css']
})
export class ModifyCandidateComponent {
messageCommande = ""
  candidateForm: FormGroup
  pageTitle: string = 'Edit Candidate';

  userFile: any;
  public imagePath: any;
  emailURL: any
  newProduit = new Candidate()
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
      phoneNumber: new FormControl('', [
        Validators.required,]),
      address: new FormControl('', [
        Validators.required,])
    }
    this.candidateForm = this.fb.group(formControls)
  }
  get firstName() { return this.candidateForm.get('firstName'); }
  get lastName() { return this.candidateForm.get('lastName'); }
  get email() { return this.candidateForm.get('email'); }
  get password() { return this.candidateForm.get('password'); }
  get phoneNumber() { return this.candidateForm.get('phoneNumber'); }
  get address() { return this.candidateForm.get('address'); }




  ngOnInit(): void {
    let idEvent = this.route.snapshot.params['id'];
    this.id = idEvent;
    this.pageTitle = `Edit Candidate Number ${this.id}`;
    this.services.findCandidateById(idEvent).subscribe((result) => {
      let event = result;
      console.log(event);
      this.candidateForm.patchValue({
        firstName: event.firstName,
        lastName: event.lastName,
        email: event.email,
        password: event.password,
        phoneNumber: event.phoneNumber,
        address: event.address
      });
    });
  }
  updatecandidate() {
    let data = this.candidateForm.value;
    let candidate = new Candidate(
      this.id,
      data.firstName,
      data.lastName,
      data.email,
      data.password,
      data.phoneNumber,
      data.address
     );
    console.log(candidate);
    console.log(data);
    this.services.updateCandidate(this.id, candidate).subscribe((res) => {
      console.log(res);
      this.router.navigate(['/ListCandidate'])
    });
  }
}
