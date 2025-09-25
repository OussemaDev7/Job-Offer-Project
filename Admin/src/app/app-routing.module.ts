import { NgModule } from '@angular/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './service/Auth.service';

import { OnlaunchComponent } from './onlaunch/onlaunch.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
//Add components
import { AddAdminComponent } from './add-admin/add-admin.component';
import { AddOffersComponent } from './add-offers/add-offers.component';
//Modify components
import { ModifyAdminComponent } from './modify-admin/modify-admin.component';
import { ModifyCandidateComponent } from './modify-candidate/modify-candidate.component';
import { ModifyOfferComponent } from './modify-offer/modify-offer.component';
//List components
import { ListeAdminComponent } from './liste-admin/liste-admin.component';
import { ListCandidatesComponent } from './list-candidates/list-candidates.component';
import { ListOffersComponent } from './list-offers/list-offers.component';
import { ListContactComponent } from './list-contact/list-contact.component';
import { ListApplicationComponent } from './list-application/list-application.component';

const routes: Routes = [
  { path: '', component: OnlaunchComponent },
  { path: 'Login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'AddAdmin', component: AddAdminComponent, canActivate: [AuthGuard] },
  { path: 'AddOffer', component: AddOffersComponent, canActivate: [AuthGuard] },
  { path: 'ModifyAdmin/:id', component: ModifyAdminComponent, canActivate: [AuthGuard] },
  { path: 'ModifyCandidate/:id', component: ModifyCandidateComponent, canActivate: [AuthGuard] },
  { path: 'ModifyOffer/:id', component: ModifyOfferComponent, canActivate: [AuthGuard] },
  { path: 'ListAdmin', component: ListeAdminComponent, canActivate: [AuthGuard] },
  { path: 'ListCandidate', component: ListCandidatesComponent, canActivate: [AuthGuard] },
  { path: 'ListOffer', component: ListOffersComponent, canActivate: [AuthGuard] },
  { path: 'ListContact', component: ListContactComponent, canActivate: [AuthGuard] },
  { path: 'ListApplication', component: ListApplicationComponent, canActivate: [AuthGuard] },
];

@NgModule({
  imports: [RouterModule.forRoot(routes),
    MatSnackBarModule
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
