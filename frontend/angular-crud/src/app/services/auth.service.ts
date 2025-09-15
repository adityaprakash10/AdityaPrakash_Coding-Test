import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient, private router: Router) {
    // Initialize the user subject with data from localStorage to handle page reloads
    this.currentUserSubject = new BehaviorSubject<any>(JSON.parse(localStorage.getItem('currentUser')!));
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    // Check if user data exists in localStorage
    return !!this.currentUserValue;
  }

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  login(credentials: any): Observable<any> {
  // Add <any> to the post request
  return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
    tap(response => { // 'response' is now of type 'any'
      // This will now work without an error
      localStorage.setItem('currentUser', JSON.stringify(response.user));
      this.currentUserSubject.next(response.user);
    })
  );
}

  logout(): void {
    // Remove user from localStorage and update the subject
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    // Redirect to the login page
    this.router.navigate(['/login']);
  }
}