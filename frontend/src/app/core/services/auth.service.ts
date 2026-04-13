import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { LOGIN_MUTATION, SIGNUP_MUTATION } from '../../graphql/operations';
import { TokenService } from './token.service';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apollo = inject(Apollo);
  private tokenService = inject(TokenService);
  private router = inject(Router);

  signup(input: { username: string; email: string; password: string }): Observable<{ token: string; user: User }> {
    return this.apollo.mutate<{ signup: { token: string; user: User } }>({
      mutation: SIGNUP_MUTATION,
      variables: { input }
    }).pipe(map(result => result.data!.signup));
  }

  login(input: { email: string; password: string }): Observable<{ token: string; user: User }> {
    return this.apollo.mutate<{ login: { token: string; user: User } }>({
      mutation: LOGIN_MUTATION,
      variables: { input }
    }).pipe(map(result => result.data!.login));
  }

  saveSession(token: string, user: User): void {
    this.tokenService.setToken(token);
    this.tokenService.setUser(user);
  }

  logout(): void {
    this.tokenService.clear();
    this.apollo.client.resetStore();
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.tokenService.isLoggedIn();
  }
}
