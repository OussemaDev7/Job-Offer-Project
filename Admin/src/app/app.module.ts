import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NgParticlesModule } from "ng-particles";
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddAdminComponent } from './add-admin/add-admin.component';
import { LoginComponent } from './login/login.component';
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ListContactComponent } from './list-contact/list-contact.component';
import { ListCandidatesComponent } from './list-candidates/list-candidates.component';
import { ListOffersComponent } from './list-offers/list-offers.component';
import { AddOffersComponent } from './add-offers/add-offers.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { MenuComponent } from './menu/menu.component';
import { FooterComponent } from './footer/footer.component';
import { ModifyAdminComponent } from './modify-admin/modify-admin.component';
import { ModifyCandidateComponent } from './modify-candidate/modify-candidate.component';
import { ModifyOfferComponent } from './modify-offer/modify-offer.component';
import { ListApplicationComponent } from './list-application/list-application.component';
import { OnlaunchComponent } from './onlaunch/onlaunch.component';

@NgModule({
  declarations: [
    AppComponent,
    AddAdminComponent,
    LoginComponent,
    ListeAdminComponent,
    ListContactComponent,
    ListCandidatesComponent,
    ListOffersComponent,
    AddOffersComponent,
    HomeComponent,
    HeaderComponent,
    MenuComponent,
    FooterComponent,
    ModifyAdminComponent,
    ModifyCandidateComponent,
    ModifyOfferComponent,
    ListApplicationComponent,
    OnlaunchComponent
  ],
  imports: [
    NgParticlesModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
