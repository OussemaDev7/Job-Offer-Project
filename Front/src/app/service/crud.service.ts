import { Injectable } from '@angular/core';
import { Candidate } from '../Entities/Candidate.Entities';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact } from '../Entities/Contact.Entities';
import { Offer } from '../Entities/Offer.Entities';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Admin } from '../Entities/Admin.Entities';
import { Application } from '../Entities/Application.Entities';
@Injectable({
  providedIn: 'root'
})
export class CrudService {
  apiUrl = 'http://localhost:8081/api'
  loginUserUrl = 'http://localhost:8081/api/candidate/login'
  constructor(private http: HttpClient) { }
  loginCandidate(candidate: Candidate) {
    return this.http.post<any>(this.loginUserUrl, candidate);
  }

  getApplication(): Observable<Application[]> {
    return this.http.get<any>("http://localhost:8081/api/application");
  }

  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + "/contact");
  }

  getAdmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiUrl + "/admin");
  }

  addCandidate(candidate: Candidate) {
    return this.http.post<any>(this.apiUrl + "/candidate", candidate);
  }

  getCandidate(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.apiUrl + "/candidate");
  }

  onDeleteCandidate(id: number) {
    const url = `${this.apiUrl + "/candidate"}/${id}`
    return this.http.delete(url)
  }
  addcontact(contact: Contact) {
    return this.http.post<any>(this.apiUrl + "/contact", contact);
  }
  getOffer(): Observable<Offer[]> {
    return this.http.get<Offer[]>(this.apiUrl + "/offer");
  }
  addapplication(event: any) {
    return this.http.post<any>(this.apiUrl + "/application", event);
  }

  getUserInfo() {
    var token = localStorage.getItem("myToken");
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(token);
    const expirationDate = helper.getTokenExpirationDate(token);
    const isExpired = helper.isTokenExpired(token);
    var decoded: any
    return decodedToken?.data
  }
  getAllApplicationbyCandidatId() {
    return this.http.get<any>("http://localhost:8081/api/application/get-all-by-id-Candidate/" + this.getUserInfo()?.id);

  }

  isLoggedIn() {

    let token = localStorage.getItem("myToken");

    if (token) {
      return true;
    } else {
      return false;
    }
  }

}
