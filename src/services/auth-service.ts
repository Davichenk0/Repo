import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private API_URL = 'https://localhost:7276/api/auth';

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }) {
    debugger
    return this.http.post<any>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          debugger
          console.log(response)
          localStorage.setItem('token', response.token);
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('token');
  }
}
