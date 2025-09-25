import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Admin } from '../Entities/Admin.Entities';
import { Observable } from 'rxjs/internal/Observable';
import { Candidate } from '../Entities/Candidate.Entities';
import { Offer } from '../Entities/Offer.Entities';
import { Contact } from '../Entities/Contact.Entities';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Application } from '../Entities/Application.Entities';
@Injectable({
  providedIn: 'root'
})
export class CrudService {
  helper = new JwtHelperService()
  apiUrl = 'http://localhost:8081/api'
  loginUserUrl = 'http://localhost:8081/api/admin/login'
  constructor(private http: HttpClient) { }


  // LOGIN
  loginAdmin(admin: Admin) {
    return this.http.post<any>(this.loginUserUrl, admin);
  }
  isLoggedIn() {
    let token = localStorage.getItem("myToken");
    if (token) {
      return true;
    } else {
      return false;
    }
  }
  userDetails(){
    let token:any=localStorage.getItem('myToken');
    let decodeToken= this.helper.decodeToken(token);
     return decodeToken.data;
   }


  // ADD
  addadmin(admin: Admin) {
    return this.http.post<any>(this.apiUrl + "/admin", admin);
  }
  addcandidate(candidate: Candidate) {
    return this.http.post<any>(this.apiUrl + "/candidate", candidate);
  }
  addoffer(offer: Offer) {
    return this.http.post<any>(this.apiUrl + "/offer", offer);
  }


  //GET
  getAdmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiUrl + "/admin");
  }

  getCandidate(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.apiUrl + "/candidate");
  }

  getOffer(): Observable<Offer[]> {
    return this.http.get<Offer[]>(this.apiUrl + "/offer");
  }

  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + "/contact");
  }

  getApplication(): Observable<Application[]> {
    return this.http.get<any>("http://localhost:8081/api/application");
  }

  //DELETE
  onDeleteAdmin(id: number) {
    const url = `${this.apiUrl + "/admin"}/${id}`
    return this.http.delete(url)
  }

  onDeleteCandidate(id: number) {
    const url = `${this.apiUrl + "/candidate"}/${id}`
    return this.http.delete(url)
  }

  onDeleteContact(id: number) {
    const url = `${this.apiUrl + "/contact"}/${id}`
    return this.http.delete(url)
  }


  //Update
  updateAdmin(id: number, admin: Admin) {
    const url = `${this.apiUrl + "/admin"}/${id}`
    return this.http.put<any>(url, admin);
  }

  findAdminById(id: number): Observable<Admin> {
    const url = `${this.apiUrl + "/admin"}/${id};`
    return this.http.get<Admin>(url)
  }

  updateCandidate(id: number, candidate : Candidate) {
    const url = `${this.apiUrl + "/candidate"}/${id}`
    return this.http.put<any>(url, candidate);
  }

  findCandidateById(id: number): Observable<Candidate> {
    const url = `${this.apiUrl + "/candidate"}/${id};`
    return this.http.get<Candidate>(url)
  }

  updateOffer(id: number, offer : Offer) {
    const url = `${this.apiUrl + "/offer"}/${id}`
    return this.http.put<any>(url, offer);
  }

  findOfferById(id: number): Observable<Offer> {
    const url = `${this.apiUrl + "/offer"}/${id};`
    return this.http.get<Offer>(url)
  }
}
