import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, EMPTY } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  
  private apiUrl = 'https://catfact.ninja/fact';

  constructor(private http: HttpClient) { }

  /**
   * Fetches a random activity suggestion (now a cat fact).
   */
  getRandomActivity(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      catchError(err => {
        // Simple error handling
        console.error('Failed to fetch data:', err);
        // In a real app, you might return a user-friendly error message
        return EMPTY; // Return an empty observable to prevent the app from crashing
      })
    );
  }
}