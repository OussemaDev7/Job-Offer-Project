import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { OfferComponent } from './offer/offer.component';
import { ApplicationComponent } from './application/application.component';
import { MyApplicationComponent } from './my-application/my-application.component';

const routes: Routes = [
  {path:'',component: LoginComponent},
  {path:'home', component: HomeComponent},
  {path:'about',component: AboutComponent},
  {path:'register',component: RegisterComponent},
  {path:'contact',component: ContactComponent},
  {path:'offer',component: OfferComponent},
  {path:'Application/:id',component: ApplicationComponent},
  {path:'myApplication',component:MyApplicationComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
