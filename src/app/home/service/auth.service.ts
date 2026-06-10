import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private isAuthenticated = new BehaviorSubject<boolean>(false);

  authStatus$ = this.isAuthenticated.asObservable();

  constructor() { }

  login(email: string, password: string): Observable<boolean> {

    if (email === 'admin@test.com' && password === '123456') {
      this.isAuthenticated.next(true);
      return of(true);
    }

    this.isAuthenticated.next(false);
    return of(false);
  }

  logout(): void {
    this.isAuthenticated.next(false);
  }
}