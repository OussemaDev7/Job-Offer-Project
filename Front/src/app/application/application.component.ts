import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-application',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.css']
})
export class ApplicationComponent {
  user: any

  userFile: any
  message?: String

  imgURL: any
  imagePath: any
  offreId: any
  fileName: any;
  constructor(
    private service: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute,
  ) { }


  application() {
    this.message = `<div class="alert alert-primary" role="alert">en cours de télechargement ...</div>`
    if (this.imgURL != undefined) {
      let RQ: any = {}
      RQ.idOffer = this.offreId
      RQ.idCandidate = this.service.getUserInfo()?.id
      RQ.cv = this.imgURL
      console.log(RQ);
      this.service.addapplication(RQ).subscribe((data) => {
        this.message = `<div class="alert alert-succes" role="alert">Ajouter avec succée ...</div>`;
        this.rediract();
      },
        err => {
          this.message = `<div class="alert alert-danger" role="alert"> echec d'ajout </div>`;
          this.rediract();
        })
    }

  }
  rediract() {
    setTimeout(() => {
      this.message = ""
      this.router.navigate(["/myApplication"]).then(() => {
        window.location.reload()
      })
    }, 2000)
  }
  OnSelectFile(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      if (file) {
        this.fileName = file.name;
      }
      this.userFile = file;
      var mimeType = event.target.files[0].type;
      var reader = new FileReader();
      this.imagePath = file;
      reader.readAsDataURL(file)
      reader.onload = (_event) => {
        this.imgURL = reader.result;
        console.log(this.imgURL)
      };
    }

  }
  ngOnInit(): void {
    this.user = localStorage.getItem("user")
    //this.currentuser=this.service.userDetail()
    this.offreId = this.rout.snapshot.params['id']
  }

}
